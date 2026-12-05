"""問題3：ひな型（templates/base.html）を継承して、templates/page.html を書く。
・<title> は「お問い合わせ | 山田 太郎」にする（block title を上書きする）
・本文（block content）に、見出し（h1）「お問い合わせ」と、段落（p）「お気軽にご連絡ください。」を入れる
ヘッダーとフッターは、base.html にあるので、page.html には書かない"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('page.html')


if __name__ == '__main__':
    app.run(debug=True)
