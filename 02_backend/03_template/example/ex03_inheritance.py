"""テンプレートの継承。/ と /works を開く。ヘッダーとフッターは base.html の1か所だけ"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('ex03_index.html')


@app.route('/works')
def works():
    return render_template('ex03_works.html', works=['メモ帳アプリ', 'ポートフォリオサイト'])


if __name__ == '__main__':
    app.run(debug=True)
