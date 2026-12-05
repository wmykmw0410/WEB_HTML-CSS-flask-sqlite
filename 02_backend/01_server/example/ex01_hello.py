"""Flask の最小構成。実行して、ブラウザで http://127.0.0.1:5000/ を開く"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return 'Hello, Flask!'


if __name__ == '__main__':
    app.run(port=5000, debug=True)
