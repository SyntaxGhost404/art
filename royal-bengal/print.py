"""Build the 24 × 13.5 inch sheet with an 8K image and outlined lettering."""
from pathlib import Path
from struct import unpack_from
from zlib import crc32
from pypdf import PdfReader, PdfWriter, Transformation
from pypdf.generic import (
    DecodedStreamObject, DictionaryObject, EncodedStreamObject, NameObject, NumberObject
)

SIZE = (7680, 4320)
PAGE = (1728, 972)
PRINT = Path('output/pdf/Feludar-Goyendagiri.pdf')


def png_rows(data):
    """Read a non-interlaced 8-bit RGB PNG. Preserve its lossless image stream."""
    if data[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError('Expected a PNG raster')
    offset = 8
    while offset < len(data):
        length, tag = unpack_from('>I4s', data, offset)
        end = offset + 8 + length
        if crc32(data[offset + 4:end]) != unpack_from('>I', data, end)[0]:
            raise ValueError(f'Bad PNG CRC for {tag!r}')
        payload = data[offset + 8:end]
        if tag == b'IHDR' and unpack_from('>II5B', payload) != (*SIZE, 8, 2, 0, 0, 0):
            raise ValueError('Expected 8K RGB scanlines')
        if tag == b'IDAT':
            yield payload
        offset = end + 4


def dictionary(**attrs):
    return DictionaryObject({NameObject('/' + key): NumberObject(v) if isinstance(v, int)
                             else NameObject('/' + v) if isinstance(v, str) else v
                             for key, v in attrs.items()})


def print_poster():
    source = Path('build/scene.png').read_bytes()
    image = EncodedStreamObject()
    image.update(dictionary(
        Type='XObject', Subtype='Image', Width=SIZE[0], Height=SIZE[1],
        ColorSpace='DeviceRGB', BitsPerComponent=8, Filter='FlateDecode',
        DecodeParms=dictionary(Predictor=15, Colors=3, Columns=SIZE[0], BitsPerComponent=8)
    ))
    # The PNG and PDF use the same predictor. No recompression or resampling.
    image._data = b''.join(png_rows(source))
    pdf = PdfWriter()
    pdf.pdf_header = '%PDF-1.6'
    page = pdf.add_blank_page(*PAGE)
    page[NameObject('/Resources')] = dictionary(XObject=dictionary(Scene=pdf._add_object(image)))
    art = DecodedStreamObject()
    art.set_data(f'q {PAGE[0]} 0 0 {PAGE[1]} 0 0 cm /Scene Do Q\n'.encode())
    page[NameObject('/Contents')] = pdf._add_object(art)

    # The title is rendered from exactly the same cut shapes as the SVGs.
    heading = PdfReader('build/heading.pdf').pages[0]
    scale = PAGE[0] / float(heading.mediabox.width)
    assert abs(float(heading.mediabox.height) * scale - PAGE[1]) < .005
    assert not heading['/Resources'].get('/Font')
    page.merge_transformed_page(heading, Transformation().scale(scale, scale))
    page.compress_content_streams()
    pdf.add_metadata({
        '/Title': 'Feludar Goyendagiri | Royal Bengal Rahasya',
        '/Subject': 'Feluda, Jatayu and Topshe before the eye of a Royal Bengal tiger',
        '/Creator': 'Original SVG drawing and hand lettering',
    })
    PRINT.parent.mkdir(parents=True, exist_ok=True)
    pdf.write(PRINT)
    check = PdfReader(PRINT, strict=True)
    assert len(check.pages) == 1 and tuple(check.pages[0].mediabox) == (0, 0, *PAGE)
    assert check.pages[0]['/Resources']['/XObject']['/Scene']._data == image._data
    print(PRINT, f'· {PRINT.stat().st_size / 1e6:.2f} MB · 320 ppi')


if __name__ == '__main__':
    print_poster()
