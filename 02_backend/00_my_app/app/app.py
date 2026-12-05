"""00_my_app：自分のポートフォリオサイト。各章の練習問題で、ここに機能を積み上げていく"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return 'ここから作っていきます'


if __name__ == '__main__':
    app.run(debug=True)
