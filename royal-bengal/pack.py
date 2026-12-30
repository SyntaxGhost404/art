"""Assemble editable artwork and source without adding reference material."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile, ZipInfo

NAME = 'Feludar-Goyendagiri'
EDITIONS = (NAME, NAME + '-duo', NAME + '-solo')
ROLES = ('Feluda', 'Jatayu', 'Topshe')
OUTPUT = Path('output')
SOURCE = OUTPUT / (NAME + '-source.zip')
PDF = OUTPUT / 'pdf' / (NAME + '.pdf')
MANIFEST = Path('SHA256SUMS')


def products():
    files = [PDF, SOURCE]
    for edition in EDITIONS:
        for suffix in ('.svg', '.png', '-4K.png', '-preview.jpg'):
            files.append(OUTPUT / (edition + suffix))
    return sorted(files + [OUTPUT / (role + '-detail.png') for role in ROLES])


def inputs():
    code = [Path(i) for i in (
        '.gitignore', 'README.md', 'draw.mjs', 'proof.mjs', 'render.mjs',
        'deliver.mjs', 'print.py', 'pack.py', 'verify.py'
    )]
    drawings = list(Path('src').glob('*.mjs'))
    editable = [p for p in products() if p.suffix in ('.svg', '.jpg')]
    return sorted(code + drawings + editable)


def digest(path):
    h = sha256()
    with path.open('rb') as f:
        for block in iter(lambda: f.read(1024 * 1024), b''):
            h.update(block)
    return h.hexdigest()


def checksums():
    return ''.join(f'{digest(p)}  {p.as_posix()}\n' for p in products())


def pack():
    # Use a fixed timestamp and explicit member list. The output should be
    # identical after unpacking and repacking on a different machine.
    with ZipFile(SOURCE, 'w', compression=ZIP_STORED) as archive:
        for path in inputs():
            if path.is_symlink() or not path.is_file():
                raise ValueError(f'Invalid source input {path}')
            info = ZipInfo(NAME + '/' + path.as_posix(), (2025, 1, 1, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, path.read_bytes(), compress_type=ZIP_STORED)
    MANIFEST.write_bytes(checksums().encode('utf-8'))
    print(SOURCE, f'· {SOURCE.stat().st_size / 1e6:.1f} MB · {len(inputs())} files')
    print(MANIFEST, '·', len(products()), 'published files')


if __name__ == '__main__':
    pack()
