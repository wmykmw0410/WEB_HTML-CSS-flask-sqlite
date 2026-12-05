"""問題1：templates/index.html を書く。「山田 太郎さん（25歳）のページ」と、見出し（h1）で表示する。
名前と年齢は、app.py が渡している変数（name・age）を使う。ヒント：{{ name }}"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('index.html', name='山田 太郎', age=25)


if __name__ == '__main__':
    app.run(debug=True)
