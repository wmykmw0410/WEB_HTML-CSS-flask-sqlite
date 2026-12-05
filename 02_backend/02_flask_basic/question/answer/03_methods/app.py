"""問題3の解答"""
from flask import Flask, request

app = Flask(__name__)


@app.route('/echo', methods=['GET', 'POST'])
def echo():
    return request.method


@app.route('/only-post', methods=['POST'])
def only_post():
    return 'POST を受け取りました'


if __name__ == '__main__':
    app.run(debug=True)
