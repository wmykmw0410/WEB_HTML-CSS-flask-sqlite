"""01_server の練習問題の解答"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return 'Hello, Flask!'


# 練習2：/hello
@app.route('/hello')
def hello():
    return 'こんにちは'


if __name__ == '__main__':
    # 練習1：ポートを 5050 に変える（URL は http://127.0.0.1:5050/ になる）
    app.run(port=5050, debug=True)

# 練習3：curl -i http://127.0.0.1:5050/hello
#   1行目が HTTP/1.1 200 OK、ヘッダーに Content-Type: text/html; charset=utf-8 が出る
# 練習4：http://127.0.0.1:5050/nothing を開くと、Network タブのステータスは 404 NOT FOUND
#   （どのルートにも当てはまらないURLに、Flask が自動で 404 を返している）
