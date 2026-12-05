"""GET と POST。ブラウザで /echo を開く（GET）。POST は curl で試す：curl -i -X POST http://127.0.0.1:5000/echo"""
from flask import Flask, request

app = Flask(__name__)


@app.route('/echo', methods=['GET', 'POST'])
def echo():
    if request.method == 'POST':
        return 'POSTで受け取りました'
    return 'GETで受け取りました'


@app.route('/only-get')
def only_get():
    return 'このルートは GET だけ（POST すると 405 Method Not Allowed）'


if __name__ == '__main__':
    app.run(debug=True)
