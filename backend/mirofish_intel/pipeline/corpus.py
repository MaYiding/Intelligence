"""Load the bundled corpus and turn uploaded files into versioned documents."""
from __future__ import annotations

import hashlib
import io
import json
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree

from ..replay import fp
from ..run import now
from ..store.db import DB
from .texts import content_hash, normalize

MAX_FILE_BYTES = 50 * 1024 * 1024
MAX_TEXT_CHARS = 80_000


class Corpus:
    def __init__(self, root: Path):
        self.root = root.resolve()
        manifest = json.loads((self.root / 'manifest.json').read_text(encoding='utf-8'))
        self.companies = {company['slug']: company for company in manifest['companies']}

    def articles(self, slugs: list[str]) -> list[dict]:
        docs = []
        for slug in sorted(set(slugs)):
            company = self.companies.get(slug)
            if not company:
                raise ValueError(f'未知企业代号：{slug}')
            file = (self.root / company['file']).resolve()
            if not file.is_relative_to(self.root):
                raise ValueError(f'语料路径超出目录：{slug}')
            source = file.read_bytes()
            if hashlib.sha256(source).hexdigest() != company['sha256']:
                raise ValueError(f'语料校验失败：{slug}')
            docs.extend(document(item, slug=slug) for item in json.loads(source)['items'])
        return docs


def document(item: dict, *, slug: str | None = None, filename: str | None = None) -> dict:
    text = normalize(item.get('content') or '')
    if not text or len(text) > MAX_TEXT_CHARS:
        raise ValueError(f'资料正文为空或超过 {MAX_TEXT_CHARS:,} 字')
    title = str(item.get('title') or filename or '未命名资料').strip()[:240] or '未命名资料'
    source = str(item.get('source_name') or filename or '未注明来源')[:240]
    metadata = dict(company_slug=slug, url=item.get('url'), title=title, source_name=source,
                    language=item.get('language'), published_at=item.get('published_at'),
                    fetched_at=item.get('fetched_at'), origin='upload' if filename else 'corpus',
                    file_name=filename)
    digest = content_hash(text)
    identity = {k: v for k, v in metadata.items() if k != 'fetched_at'}
    return dict(doc_id='doc_' + fp(identity, digest), **metadata, content=text,
                content_hash=digest, created_at=now())


class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text: list[str] = []
        self.hidden = 0

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'head'):
            self.hidden += 1
        if tag in ('p', 'div', 'br', 'li', 'section'):
            self.text.append('\n')

    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'head'):
            self.hidden = max(0, self.hidden - 1)

    def handle_data(self, data):
        if not self.hidden:
            self.text.append(data)


def upload_documents(filename: str, raw: bytes) -> list[dict]:
    filename = Path(filename).name
    suffix = Path(filename).suffix.lower()
    if not raw or len(raw) > MAX_FILE_BYTES:
        raise ValueError(f'文件为空或超过 {MAX_FILE_BYTES // (1024 * 1024)} MB')
    if suffix == '.pdf':
        from pypdf import PdfReader

        reader = PdfReader(io.BytesIO(raw))
        if len(reader.pages) > 100:
            raise ValueError('PDF 最多支持 100 页')
        content = '\n'.join(page.extract_text() or '' for page in reader.pages)
    elif suffix == '.docx':
        w = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
        with ZipFile(io.BytesIO(raw)) as archive:
            xml = archive.getinfo('word/document.xml')
            if xml.file_size > MAX_FILE_BYTES:
                raise ValueError('DOCX 正文过大')
            tree = ElementTree.fromstring(archive.read(xml))
        content = '\n'.join(''.join(node.text or '' for node in p.iter(w + 't'))
                            for p in tree.iter(w + 'p'))
    elif suffix == '.json':
        payload = json.loads(raw.decode('utf-8-sig'))
        if isinstance(payload, dict):
            payload = payload.get('items', [payload])
        if not isinstance(payload, list) or not payload or len(payload) > 100:
            raise ValueError('JSON 须包含 1–100 篇文章')
        for item in payload:
            if not isinstance(item, dict) or not all(
                value is None or isinstance(value, str) for value in item.values()
            ):
                raise ValueError('JSON 的文章字段须为文本')
        return [document(item, filename=filename) for item in payload]
    elif suffix in ('.html', '.htm', '.txt', '.md', '.markdown'):
        content = raw.decode('utf-8-sig')
        if suffix in ('.html', '.htm'):
            parser = VisibleText()
            parser.feed(content)
            content = ''.join(parser.text)
    else:
        raise ValueError(f'不支持的资料格式：{suffix}')
    return [document({'content': content}, filename=filename)]


def attach_documents(db: DB, project_id: str, docs: list[dict], companies: list[str]) -> None:
    db.executemany('INSERT OR IGNORE INTO project_companies VALUES (?,?)',
                   [(project_id, company) for company in companies])
    for doc in sorted(docs, key=lambda d: (d['published_at'] or '', d['doc_id'])):
        columns = ','.join(doc)
        placeholders = ','.join('?' for _ in doc)
        db.execute(f'INSERT OR IGNORE INTO corpus_docs ({columns}) VALUES ({placeholders})', tuple(doc.values()))
        db.execute('INSERT OR IGNORE INTO project_docs VALUES (?,?)', (project_id, doc['doc_id']))


def project_documents(db: DB, project_id: str) -> list[dict]:
    return [dict(row) for row in db.all('''
        SELECT d.* FROM project_docs p JOIN corpus_docs d USING (doc_id)
        WHERE p.project_id=? ORDER BY p.rowid
    ''', (project_id,))]
