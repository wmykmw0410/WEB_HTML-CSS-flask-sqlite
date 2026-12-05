"""問題4の解答"""
from urllib.parse import parse_qsl, urlparse


def parse_url(url):
    parts = urlparse(url)
    return {
        'scheme': parts.scheme,
        'host': parts.hostname,
        'port': parts.port,                       # 書かれていなければ None
        'path': parts.path,
        'query': dict(parse_qsl(parts.query)),    # 'tag=Python&page=2' → {'tag': 'Python', 'page': '2'}
    }


if __name__ == '__main__':
    print(parse_url('http://127.0.0.1:5000/works?tag=Python&page=2'))
    print(parse_url('https://example.com/'))
