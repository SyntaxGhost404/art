"""Read back the complete release, including all editions and source files."""
from base64 import b64decode
from hashlib import sha256
from struct import unpack, unpack_from
from subprocess import check_output
from xml.etree import ElementTree as xml
from zipfile import ZipFile, ZIP_STORED
from zlib import crc32, decompressobj
import re

from pypdf import PdfReader

from pack import (
    NAME, ROLES, EDITIONS, OUTPUT, SOURCE, MANIFEST, PDF,
    inputs, products, checksums, digest
)

SVG = '{http://www.w3.org/2000/svg}'
INK = '{http://www.inkscape.org/namespaces/inkscape}'
LINK = '{http://www.w3.org/1999/xlink}href'
LAYERS = ('back cheek silver iris grove eyelids stripes canopy bank-ivy costume '
          'feluda weapon creeper border topshe jatayu grain heading').split()
TAGS = ('svg title desc defs linearGradient radialGradient stop g ellipse '
        'rect path image pattern clipPath').split()


def chunks(data):
    assert data[:8] == b'\x89PNG\r\n\x1a\n'
    offset = 8
    while offset < len(data):
        size, tag = unpack_from('>I4s', data, offset)
        end = offset + 8 + size
        assert crc32(data[offset+4:end]) == unpack_from('>I', data, end)[0]
        yield tag, data[offset+8:end]
        offset = end + 4
        if tag == b'IEND':
            assert offset == len(data) and size == 0
            return
    raise AssertionError('PNG ends before IEND')


def drawing(name, omit):
    root = xml.parse(OUTPUT / (name + '.svg')).getroot()
    assert root.get('viewBox') == '0 0 1600 900'
    assert root.get('width') == '3840' and root.get('height') == '2160'
    layers = [e for e in root if e.get(INK+'groupmode') == 'layer']
    assert [e.get('id') for e in layers] == [k for k in LAYERS if k not in omit]
    ids, links, textures = set(), set(), []
    count = 0
    for e in root.iter():
        assert e.tag in {SVG + tag for tag in TAGS}
        if 'id' in e.attrib:
            key = e.get('id')
            assert key not in ids, key
            ids.add(key)
        if e.tag == SVG+'path':
            count += 1
            assert not re.search('NaN|undefined|Infinity', e.get('d'))
        for k, v in e.attrib.items():
            if k == LINK or k == 'href':
                assert e.tag == SVG+'image' and v.startswith('data:image/png;base64,')
                data = b64decode(v.split(',', 1)[1], validate=True)
                palette = dict(chunks(data))
                # Each inline screen holds a single colour in 256 alpha levels.
                assert palette[b'PLTE'] in (bytes(768), b'\xff' * 768)
                assert palette[b'tRNS'] == bytes(range(256))
                textures.append(unpack_from('>IIBB', data, 16))
            if 'url(' in v:
                match = re.fullmatch(r'url\(#([^)]+)\)', v)
                assert match, v
                links.add(match[1])
    assert links <= ids, links - ids
    assert len(root.findall('.//'+SVG+'image')) == 3
    assert sorted(textures) == [(868,868,8,3), (960,2250,8,3), (1050,1050,8,3)]
    assert count > 11000
    # Make sure the editable components belong to the correct portrait.
    parts = {
        'feluda': {'face', 'gaze', 'feluda-brows', 'bridge', 'lips', 'hair',
                   'beard', 'moustache'},
        'jatayu': {'oli-complexion', 'oli-mouth', 'oli-spectacles', 'oli-eye-line',
                   'oli-bag', 'oli-watch'},
        'topshe': {'moin-complexion', 'moin-gaze', 'moin-brows', 'moin-nose',
                   'moin-lips', 'moin-waves', 'moin-shirt'},
    }
    for role, required in parts.items():
        if role in omit:
            assert required.isdisjoint(ids), role
        else:
            layer = next(e for e in layers if e.get('id') == role)
            groups = {e.get('id') for e in layer.iter(SVG+'g')}
            assert required <= groups, (role, required - groups)
    print(name, len(layers), 'layers,', count, 'paths, three single-colour screens')
    # Include every definition as well as every layer when comparing editions.
    return {e.get('id'): sha256(xml.tostring(e)).digest()
            for e in layers + list(root.find(SVG+'defs'))}


def scan(streams, width, height):
    inflate = decompressobj()
    received = 0
    for stream in streams:
        received += len(inflate.decompress(stream))
    received += len(inflate.flush())
    assert inflate.eof and not inflate.unused_data
    assert received == (3*width+1)*height


def png(name, w, h, ppi):
    data = (OUTPUT / (name+'.png')).read_bytes()
    info = {}
    streams = []
    for tag, payload in chunks(data):
        if tag == b'IDAT':
            streams.append(payload)
        else:
            info[tag] = payload
    assert unpack('>II5B', info[b'IHDR']) == (w, h, 8, 2, 0, 0, 0)
    assert info[b'sRGB'] == b'\0'
    density = round(ppi / .0254)
    assert unpack('>IIB', info[b'pHYs']) == (density, density, 1)
    scan(streams, w, h)
    print(name, w, '×', h, ppi, 'ppi, RGB')


def print_edition():
    pdf = PdfReader(PDF, strict=True)
    assert len(pdf.pages) == 1
    page = pdf.pages[0]
    assert tuple(page.mediabox) == (0,0,1728,972)
    assert not page.get('/Annots')
    res = page['/Resources']
    assert not res.get('/Font')
    image = res['/XObject']['/Scene']
    assert (image['/Width'], image['/Height']) == (7680,4320)
    assert image['/BitsPerComponent'] == 8 and image['/ColorSpace'] == '/DeviceRGB'
    assert image['/Filter'] == '/FlateDecode'
    assert image['/DecodeParms']['/Predictor'] == 15
    assert image['/DecodeParms']['/Columns'] == 7680
    scan([image._data], 7680, 4320)
    ops = page.get_contents().operations
    assert any(op == b'Do' and operands[0] == '/Scene' for operands, op in ops)
    assert sum(op in (b'l',b'c') for _, op in ops) > 500
    print(PDF, '24 × 13.5 inches, lossless 8K scene and vector title')


def archive():
    with ZipFile(SOURCE) as z:
        expected = {NAME + '/' + p.as_posix(): p for p in inputs()}
        assert z.namelist() == list(expected)
        for member in z.infolist():
            assert member.compress_type == ZIP_STORED
            assert sha256(z.read(member)).hexdigest() == digest(expected[member.filename])
    assert MANIFEST.read_bytes() == checksums().encode('utf-8')
    assert all(0 < p.stat().st_size < 100*1024*1024 for p in products())
    print(len(expected), 'source files and', len(products()), 'output checksums verified')


def verify():
    if not __debug__:
        raise RuntimeError('Run without -O to enable all checks')
    main = drawing(EDITIONS[0], set())
    duo = drawing(EDITIONS[1], {'topshe'})
    solo = drawing(EDITIONS[2], {'topshe','jatayu'})
    assert solo.items() < duo.items() < main.items(), 'A common layer or resource changed'
    for name in EDITIONS:
        png(name, 7680, 4320, 320)
        png(name+'-4K', 3840, 2160, 320)
        data = check_output(['magick', str(OUTPUT / (name+'-preview.jpg')),
                             '-format', '%m %wx%h', 'info:'])
        assert data == b'JPEG 1920x1080'
    for role in ROLES:
        png(role + '-detail', 2160, 2160, 300)
    print_edition()
    archive()


if __name__ == '__main__':
    verify()
