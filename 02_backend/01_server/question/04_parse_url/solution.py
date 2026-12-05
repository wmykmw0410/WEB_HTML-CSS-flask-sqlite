"""問題4：URL を、部品に分ける関数 parse_url(url) を書く。
    parse_url('http://127.0.0.1:5000/works?tag=Python&page=2')
    → {'scheme': 'http', 'host': '127.0.0.1', 'port': 5000, 'path': '/works', 'query': {'tag': 'Python', 'page': '2'}}
ポートが書かれていなければ、port は None。クエリが無ければ、query は空の辞書 {}。
ヒント：標準ライブラリの urllib.parse（urlparse と parse_qsl）。
確認：python solution.py（下の print の結果を、上の例と見比べる）"""
from urllib.parse import parse_qsl, urlparse


def parse_url(url):
    return {}


if __name__ == '__main__':
    print(parse_url('http://127.0.0.1:5000/works?tag=Python&page=2'))
    print(parse_url('https://example.com/'))
