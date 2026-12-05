"""問題3：ログに出しても安全なように、URL の中のパスワードを、*** に隠す関数 mask_url(url) を書く。
  postgresql://user:secret@host:5432/db → postgresql://user:***@host:5432/db
パスワードが入っていない URL（sqlite:///site.sqlite など）は、そのまま返す。
ヒント：@ の前の、user:password の部分を、正規表現（re.sub）で直す。パスワードに : や @ が含まれない前提でよい"""
import re


def mask_url(url):
    return url


if __name__ == '__main__':
    print(mask_url('postgresql://user:secret@host:5432/db'))
    print(mask_url('sqlite:///site.sqlite'))
