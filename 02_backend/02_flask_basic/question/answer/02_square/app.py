"""問題2の解答"""
from flask import Flask

app = Flask(__name__)


@app.route('/square/<int:n>')
def square(n):
    return str(n * n)


if __name__ == '__main__':
    app.run(debug=True)
