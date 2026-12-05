r"""問題4：ログイン後の移動先 ?next=… が、安全かどうかを調べる関数 is_safe_next(target) を書く。
このサイトの中のパスのときだけ True。次はすべて False にする。
  None・空文字 ／ http://evil.example/ のように、ほかのサイトを指すもの ／ //evil.example/ （// で始まるもの）
  /\evil.example （ブラウザは、\ を / として扱うので、これも危ない。\ を含むものは False）
True になる例：/admin ・ /works?tag=Python
ヒント：/ で始まる、// で始まらない、\ を含まない、urlparse の netloc が空"""
from urllib.parse import urlparse


def is_safe_next(target):
    return True


if __name__ == '__main__':
    for t in ['/admin', '/works?tag=Python', None, '', 'http://evil.example/', '//evil.example/', '/\\evil.example']:
        print(repr(t), is_safe_next(t))
