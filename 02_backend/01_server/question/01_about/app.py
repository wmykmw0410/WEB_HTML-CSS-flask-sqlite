"""問題1：/about にアクセスすると「プロフィール」と表示されるようにする。
実行：python app.py → ブラウザで http://127.0.0.1:5000/about を開く"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return 'ホーム'


# ここに、/about のルートを書く


if __name__ == '__main__':
    app.run(debug=True)
