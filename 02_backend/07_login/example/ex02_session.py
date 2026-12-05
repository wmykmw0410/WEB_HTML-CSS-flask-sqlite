"""session（署名つき Cookie）。/count を開いて、再読み込みするたびに数が増えることを確かめる。
開発者ツールの Application タブ（Cookies）で、session という Cookie を見る"""
from flask import Flask, session

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'   # session の署名に使う（これが無いと、session は使えない）


@app.route('/count')
def count():
    session['count'] = session.get('count', 0) + 1
    return f'{session["count"]}回目のアクセスです'


@app.route('/reset')
def reset():
    session.clear()
    return 'リセットしました'


if __name__ == '__main__':
    app.run(debug=True)
