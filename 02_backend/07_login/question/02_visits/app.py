"""問題2：/visit にアクセスするたびに、「1回目」「2回目」…と、その人のアクセス回数を表示する（session を使う）。
/reset にアクセスすると、回数を 0 に戻して「リセットしました」と表示する。
ヒント：session.get('visits', 0) + 1 を session['visits'] に入れる。session を使うには SECRET_KEY が必要（設定してある）"""
from flask import Flask, session

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'


if __name__ == '__main__':
    app.run(debug=True)
