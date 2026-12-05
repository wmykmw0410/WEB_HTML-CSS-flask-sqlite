"""問題4の解答"""
from urllib.parse import urlparse


def is_safe_next(target):
    if not target:
        return False
    if not target.startswith('/') or target.startswith('//') or '\\' in target:
        return False
    return not urlparse(target).netloc


if __name__ == '__main__':
    for t in ['/admin', '/works?tag=Python', None, '', 'http://evil.example/', '//evil.example/', '/\\evil.example']:
        print(repr(t), is_safe_next(t))
