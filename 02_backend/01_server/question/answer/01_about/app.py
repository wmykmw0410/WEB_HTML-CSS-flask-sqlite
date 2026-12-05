"""問題1の解答"""
from flask import Flask

app = Flask(__name__)


@app.route('/')
def index():
    return 'ホーム'


@app.route('/about')
def about():
    return 'プロフィール'


if __name__ == '__main__':
    app.run(debug=True)
