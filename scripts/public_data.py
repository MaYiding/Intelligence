"""Remove contact details in public corpus text while keeping character offsets intact."""
from __future__ import annotations

import re

# Bound the local part and avoid touching hashes, article URLs and numeric metrics.
EMAIL = re.compile(r'[\w.+%-]{1,64}@[a-zA-Z0-9.-]{1,180}\.[a-zA-Z]{2,24}', re.ASCII)
PHONE = re.compile(
    r'(?<![a-zA-Z0-9_./-])(?:0\d{2,3}[-－ ]\d{7,8}|(?:400|800)[- ]\d{3,4}[- ]\d{3,4}'
    r'|(?:\+?86[- ]?)?1[3-9]\d{9})(?![a-zA-Z0-9_./-])'
)


def mask_contacts(text: str) -> str:
    # Avoid scanning long, unbroken hashes for an email where there is no @.
    def mask(match):
        return '＊' * len(match.group())

    if '@' in text:
        text = EMAIL.sub(mask, text)
    return PHONE.sub(mask, text)
