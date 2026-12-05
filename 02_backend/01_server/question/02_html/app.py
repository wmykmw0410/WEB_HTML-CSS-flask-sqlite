"""問題2：/ で、HTML を返す。見出し（h1）に「山田 太郎のサイト」、その下に段落（p）で「ようこそ」と書く。
ヒント：Flask は、文字列を返すと、HTML として表示する。ブラウザで表示して、見出しの大きさになっているか確かめる"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return '山田 太郎のサイト'   # ← HTML に直す


if __name__ == '__main__':
    app.run(debug=True)
