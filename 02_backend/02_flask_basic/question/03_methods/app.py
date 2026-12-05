"""問題3：/echo は、GET と POST の両方を受け付けて、届いたメソッドの名前（GET か POST）を表示する。
/only-post は、POST だけを受け付ける（GET でアクセスすると、405 Method Not Allowed になる）。
確認：ブラウザ（GET）と、curl -X POST http://127.0.0.1:5000/echo（POST）の両方で試す"""
from flask import Flask, request

app = Flask(__name__)


@app.route('/echo')
def echo():
    return ''


@app.route('/only-post')
def only_post():
    return 'POST を受け取りました'


if __name__ == '__main__':
    app.run(debug=True)
