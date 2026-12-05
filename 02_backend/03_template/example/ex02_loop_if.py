"""for と if。/ を開く。/?user=山田 のようにクエリを付けると、ログイン中の表示に変わる。/?empty=1 で「作品なし」"""
from flask import Flask, render_template, request

app = Flask(__name__)

WORKS = [
    {'title': 'メモ帳アプリ', 'date': '2026-09'},
    {'title': 'ポートフォリオサイト', 'date': '2026-08'},
    {'title': 'カフェのランディングページ', 'date': '2026-07'},
]


@app.route('/')
def index():
    works = [] if request.args.get('empty') else WORKS
    return render_template('ex02_loop_if.html', works=works, user=request.args.get('user'))


if __name__ == '__main__':
    app.run(debug=True)
