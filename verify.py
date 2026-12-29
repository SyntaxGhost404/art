"""Read back the exported files and confirm their structure."""
from pathlib import Path
from base64 import b64decode
from struct import unpack
import re
import zlib
import xml.etree.ElementTree as xml
from pypdf import PdfReader

svg = '{http://www.w3.org/2000/svg}'
ink = '{http://www.inkscape.org/namespaces/inkscape}'
link = '{http://www.w3.org/1999/xlink}href'
for file in ['output/Feluda.svg','proofs/Feluda-smile.svg']:
    doc=xml.parse(file)
    root=doc.getroot()
    assert root.attrib['viewBox']=='0 0 901 1280'
    layers=[e for e in root if e.get(ink+'groupmode')=='layer']
    assert len(layers)==18
    groups={e.get(ink+'label') for e in root.iter(svg+'g')}
    assert {'ফেলুদা','Prodosh C. Mitter','PRIVATE INVESTIGATOR',
            '21 Rajani Sen Road, Ballygunge, Kolkata'}<=groups
    paths=list(root.iter(svg+'path'))
    assert len(paths)>6700 and not list(root.iter(svg+'text'))
    assert not list(root.iter(svg+'script'))
    names=[e.get('id') for e in root.iter() if e.get('id')]
    assert len(names)==len(set(names))
    refs={m for e in root.iter() for v in e.attrib.values() for m in re.findall(r'url\(#([^)]+)\)',v)}
    assert refs<=set(names)
    tex=[]
    for node in root.iter():
        if node.get(link):
            href=node.get(link)
            assert href.startswith('data:image/png;base64,')
            image=b64decode(href.partition(',')[2])
            tex.append(unpack('>IIBB',image[16:26]))
    assert sorted(tex)==[(768,768,8,0),(1344,1944,8,0)]
    print(file, len(layers),'layers,',len(paths),'paths, two grayscale paper textures')

for file,width,height in [('Feluda',5406,7680),('Feluda-detail',2160,2160),('Feluda-smile',3604,5120)]:
    data=Path('output',file+'.png').read_bytes()
    assert data[:8]==b'\x89PNG\r\n\x1a\n'
    assert unpack('>IIBB',data[16:26])==(width,height,8,2)
    pos=8
    total=0
    decoder=zlib.decompressobj()
    tags=set()
    while pos<len(data):
        length,tag=unpack('>I4s',data[pos:pos+8])
        end=pos+12+length
        value=data[pos+8:end-4]
        assert zlib.crc32(tag+value)==unpack('>I',data[end-4:end])[0]
        if tag==b'pHYs':
            assert unpack('>IIB',value)==(11811,11811,1)
        if tag==b'IDAT':
            total+=len(decoder.decompress(value))
        tags.add(tag)
        pos=end
    total+=len(decoder.flush())
    assert {b'sRGB',b'pHYs',b'IHDR',b'IDAT',b'IEND'}<=tags and decoder.eof
    assert total==(3*width+1)*height
    print(file,width,height,'complete RGB scanlines')

pdf=PdfReader('output/pdf/Feluda-A3.pdf')
assert len(pdf.pages)==1
pg=pdf.pages[0]
assert abs(float(pg.mediabox.width)*25.4/72-297)<.01
assert abs(float(pg.mediabox.height)*25.4/72-420)<.01
assert not pg.get('/Annots')
objects=pg['/Resources']['/XObject']
images=[o.get_object() for o in objects.values() if o.get_object().get('/Subtype')=='/Image']
assert [(o['/Width'],o['/Height']) for o in images]==[(3604,5120)]
assert len(pg.get_contents().operations)>500
print('A3 print sheet, 310 ppi artwork and vector lettering')
