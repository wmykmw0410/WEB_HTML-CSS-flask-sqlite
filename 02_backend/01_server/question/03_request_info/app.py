"""問題3：/info にアクセスすると、「メソッド：GET　パス：/info」のように、届いたリクエストの情報を表示する。
ヒント：flask の request を使う。request.method がメソッド、request.path がパス。
確認：ブラウザで開くのと、curl -X POST で送るのとで、メソッドの表示が変わるか（POST を受けるには methods の指定が要る）"""
from flask import Flask, request

app = Flask(__name__)


@app.route('/info')
def info():
    return ''


if __name__ == '__main__':
    app.run(debug=True)
