"""問題1：/search?q=py のように、クエリで受け取った語を含む名前だけを、「,」でつないで表示する（大文字・小文字は区別しない）。
q が無い、または空のときは、すべての名前を表示する。
  /search?q=py   → Python,JavaScript は含まないので、Python だけ（'Python'）
  /search        → Python,JavaScript,HTML,CSS
ヒント：request.args.get('q', '')。比較は、両方を lower() にしてから、in で行う"""
from flask import Flask, request

app = Flask(__name__)

NAMES = ['Python', 'JavaScript', 'HTML', 'CSS']


@app.route('/search')
def search():
    return ''


if __name__ == '__main__':
    app.run(debug=True)
