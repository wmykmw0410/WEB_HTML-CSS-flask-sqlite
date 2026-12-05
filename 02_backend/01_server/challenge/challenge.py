"""01_server の練習問題。README の「8. 練習問題」を見ながら、書き足していく"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return 'Hello, Flask!'


# 練習2：/hello にアクセスすると「こんにちは」を返すルートを書く


if __name__ == '__main__':
    # 練習1：ポートを 5050 に変える
    app.run(port=5000, debug=True)
