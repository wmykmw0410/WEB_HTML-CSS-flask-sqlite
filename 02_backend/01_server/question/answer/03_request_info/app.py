"""問題3の解答"""
from flask import Flask, request

app = Flask(__name__)


@app.route('/info', methods=['GET', 'POST'])
def info():
    return f'メソッド：{request.method}　パス：{request.path}'


if __name__ == '__main__':
    app.run(debug=True)
