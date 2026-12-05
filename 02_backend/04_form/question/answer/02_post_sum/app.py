"""問題2の解答"""
from flask import Flask, request

app = Flask(__name__)


@app.route('/sum', methods=['POST'])
def sum_route():
    try:
        a = int(request.form.get('a', ''))
        b = int(request.form.get('b', ''))
    except ValueError:
        return '整数を入力してください', 400
    return str(a + b)


if __name__ == '__main__':
    app.run(debug=True)
