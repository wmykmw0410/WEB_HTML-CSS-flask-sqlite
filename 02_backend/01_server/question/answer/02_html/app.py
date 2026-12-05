"""問題2の解答"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return '<h1>山田 太郎のサイト</h1><p>ようこそ</p>'


if __name__ == '__main__':
    app.run(debug=True)
