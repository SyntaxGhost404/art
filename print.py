"""Compose the A3 print sheet. The lettering remains outlined on the top plate."""
from pathlib import Path
from io import BytesIO
from reportlab import rl_config
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A3
from reportlab.lib.colors import HexColor
from pypdf import PdfReader, PdfWriter, Transformation

rl_config.useA85 = 0
folder = Path('tmp/pdfs')
out = Path('output/pdf/Feluda-A3.pdf')
page_w, page_h = A3
art_w = page_h * 901 / 1280
dx = (page_w - art_w) / 2
paper = BytesIO()
c = Canvas(paper, pagesize=A3, invariant=1, pageCompression=1)
# The A3 sheet is fractionally wider. Continue the gold into the difference.
c.setFillColor(HexColor('#ffe29d'))
c.rect(0,0,page_w,page_h,stroke=0,fill=1)
c.drawImage(str(folder / 'scene.png'), dx,0,width=art_w,height=page_h)
c.showPage()
c.save()
base = PdfReader(paper).pages[0]
type_plate = PdfReader(str(folder/'type.pdf')).pages[0]
scale = page_h/float(type_plate.mediabox.height)
assert abs(float(type_plate.mediabox.width) * scale - art_w) < .02
base.merge_transformed_page(type_plate, Transformation().scale(scale).translate(tx=dx,ty=0))
result = PdfWriter()
result.add_page(base)
result.add_metadata({
    '/Title':'Feluda | ফেলুদা',
    '/Subject':'Prodosh C. Mitter, Private Investigator. A portrait in lamplight.',
    '/Creator':'Original SVG illustration and lettering',
})
with out.open('wb') as fh:
    result.write(fh)
verify = PdfReader(out)
assert len(verify.pages) == 1
assert all(abs(float(a)-b)<.01 for a,b in zip(verify.pages[0].mediabox, (0,0,page_w,page_h)))
assert '/Font' not in type_plate['/Resources']
print(f'{out}   {out.stat().st_size / 1e6:.2f} MB   {page_w:.2f} × {page_h:.2f} pt')
