"""ルーティング：URL ごとに、答える関数を決める。http://127.0.0.1:5000/ と /about を開く"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return '<h1>ホーム</h1><a href="/about">プロフィールへ</a>'


@app.route('/about')
def about():
    return '<h1>プロフィール</h1><a href="/">ホームへ</a>'


@app.route('/created')
def created():
    return '作成しました', 201   # 2つ目の値が、ステータスコード


if __name__ == '__main__':
    app.run(debug=True)
