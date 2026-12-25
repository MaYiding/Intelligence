"""Audit the Git index or a downloaded source ZIP without echoing matched secrets."""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import stat
import subprocess
from zipfile import ZipFile

from public_data import EMAIL, PHONE

ROOT = Path(__file__).resolve().parents[1]
MOCK = 'frontend/src/mock/data/'
BUNDLES = {MOCK + name + '.json.gz' for name in ('graph', 'trace', 'evidence', 'review')}
REQUIRED = BUNDLES | {
    MOCK + 'company-ai.json', 'LICENSE', 'README.md', '.env.sample', '.env.demo',
    'backend/pyproject.toml', 'backend/uv.lock', 'backend/mirofish_intel/api.py',
    'frontend/package-lock.json', 'frontend/src/api/live/index.js', 'frontend/src/api/mock/index.js',
    'data/corpus/manifest.json', 'compose.yaml', 'backend/Dockerfile', 'frontend/Dockerfile',
}
PRIVATE = re.compile(
    r'(^|/)(?:\.git|\.intelligence\.local|\.venv|\.wrangler|node_modules|__pycache__|'
    r'dist(?:-demo)?|data/(?:state|cache)|\.dev\.vars[^/]*|login\.json|\.DS_Store)(?:$|/)'
    r'|\.(?:local|log|pem|p12|pfx|key|token|pyc|db|sqlite3?|zip)(?:-[a-z]+)?$', re.I)
CHECKS = {
    'home path': re.compile(rb'/(?:Users|home|Volumes|var/folders|private/var|mnt)/|[A-Za-z]:[\\/]+Users[\\/]+', re.I),
    'private network': re.compile(rb'(?<![\d.])(?:10\.\d{1,3}|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}(?![\d.])'),
    'secret material': re.compile(rb'-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----|(?:sk-|gh[pousr]_|github_pat_|q\d+d_|Bearer\s+)[\w.-]{18,}|AKIA[A-Z0-9]{16}'),
    'credential in URL': re.compile(rb'https?://[^/\s:"]{1,60}:[^/\s"]{1,100}@|[?&](?:api_key|access_token|token|signature)=[^&\s"]+', re.I),
    'non-empty credential': re.compile(rb'''(?im)^[ \t]*(?:export[ \t]+)?[\w-]*(?:API_KEY|SECRET|PASSWORD|TOKEN)[ \t]*=[ \t]*["']?[^\s'"]{8,}$'''),
    'email': re.compile(EMAIL.pattern.encode(), re.ASCII),
}


def index_files():
    def git(*args):
        return subprocess.check_output(['git', *args], cwd=ROOT)

    for item in git('ls-files', '-sz').split(b'\0'):
        if not item:
            continue
        meta, path = item.split(b'\t', 1)
        mode, oid, stage = meta.split()
        if stage != b'0' or mode not in (b'100644', b'100755'):
            raise ValueError('Index contains links, submodules or unresolved conflicts')
        yield path.decode(), git('cat-file', 'blob', oid.decode())


def archive_files(path):
    with ZipFile(path) as archive:
        prefix = None
        for entry in archive.infolist():
            name = PurePosixPath(entry.filename)
            if (name.is_absolute() or '..' in name.parts or '\\' in entry.filename
                    or stat.S_ISLNK(entry.external_attr >> 16)):
                raise ValueError('Archive contains an invalid path or symlink')
            if entry.is_dir():
                continue
            prefix = prefix or name.parts[0]
            if len(name.parts) < 2 or name.parts[0] != prefix:
                raise ValueError('Expected one top-level source directory')
            yield name.relative_to(prefix).as_posix(), archive.read(entry)


def check(files):
    errors = []
    hashes = {}
    manifest = {}
    for name, raw in files:
        if name in hashes:
            errors.append('duplicate file')
        hashes[name] = hashlib.sha256(raw).hexdigest()
        if (PRIVATE.search(name) or any(p.startswith('.env') for p in name.split('/'))
                and name not in ('.env.sample', '.env.demo')):
            errors.append(f'{name}: private or generated file')
            continue
        if name.endswith('.gz'):
            raw = gzip.decompress(raw)
        if name == 'data/corpus/manifest.json':
            manifest = json.loads(raw)
        if name in BUNDLES:
            json.loads(raw)
        if name == 'LICENSE' and not raw.startswith(b'MIT License'):
            errors.append('LICENSE: expected MIT')
        if name == '.env.sample' and any(re.search(rb'(?m)^' + k + rb'=.+$', raw)
                                         for k in (b'GEN_API_KEY', b'JEV_API_KEY', b'GEN_BASE_URL', b'MI_HTTP_PROXY')):
            errors.append(f'{name}: private configuration must be blank')
        for label, pattern in CHECKS.items():
            if label == 'email' and b'@' not in raw:
                continue
            if pattern.search(raw):
                errors.append(f'{name}: {label}')
        if name.startswith((MOCK, 'data/corpus/')) and PHONE.search(raw.decode()):
            errors.append(f'{name}: contact number')
    for missing in REQUIRED - hashes.keys():
        errors.append(f'{missing}: missing')
    for company in manifest.get('companies', []):
        path = 'data/corpus/' + company['file']
        if hashes.get(path) != company['sha256']:
            errors.append(f'{path}: corpus checksum mismatch')
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'Checked {len(hashes)} files including {len(BUNDLES)} expanded Mock bundles and '
          f'{len(manifest["companies"])} corpus checksums.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--zip', type=Path, help='GitHub source ZIP (default: inspect the Git index)')
    args = parser.parse_args()
    check(archive_files(args.zip) if args.zip else index_files())
