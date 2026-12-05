"""問題2：データベースの URL を直す関数 fix_db_url(url) を書く。
古いサービスは、postgres:// で始まる URL を渡してくるが、SQLAlchemy は postgresql:// でないと受け付けない。
  postgres://u:pw@host/db     → postgresql://u:pw@host/db
  postgresql://u:pw@host/db   → そのまま ／ sqlite:///site.sqlite → そのまま
ヒント：文字列の「先頭」だけを、1回だけ置き換える（str.replace の3つ目の引数）"""


def fix_db_url(url):
    return url


if __name__ == '__main__':
    print(fix_db_url('postgres://u:pw@host/db'))
