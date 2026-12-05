"""問題2：/square/5 にアクセスすると、5 の2乗の「25」を表示する。整数でないとき（/square/abc）は、404 になるようにする。
ヒント：<int:n> と書くと、整数のときだけ当てはまり、受け取る値も整数になる。表示は str() で文字列にする"""
from flask import Flask

app = Flask(__name__)


if __name__ == '__main__':
    app.run(debug=True)
