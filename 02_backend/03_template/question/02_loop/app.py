"""問題2：templates/works.html を書く。works の作品を、<li> で1件ずつ「タイトル（制作年月）」の形で並べる。
作品が1件も無いときは、<li>作品はまだありません</li> を表示する。
ヒント：{% for … %}…{% else %}…{% endfor %}。app.py の /?empty=1 で、空の場合を試せる"""
from flask import Flask, render_template, request

app = Flask(__name__)

WORKS = [
    {'title': 'メモ帳アプリ', 'date': '2026-09'},
    {'title': 'ポートフォリオサイト', 'date': '2026-08'},
]


@app.route('/')
def index():
    works = [] if request.args.get('empty') else WORKS
    return render_template('works.html', works=works)


if __name__ == '__main__':
    app.run(debug=True)
