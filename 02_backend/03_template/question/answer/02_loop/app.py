"""問題2の解答"""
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
