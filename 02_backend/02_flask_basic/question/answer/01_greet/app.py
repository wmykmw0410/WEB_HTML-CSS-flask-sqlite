"""問題1の解答"""
from flask import Flask

app = Flask(__name__)


@app.route('/greet/<name>')
def greet(name):
    return f'こんにちは、{name}さん'


if __name__ == '__main__':
    app.run(debug=True)
