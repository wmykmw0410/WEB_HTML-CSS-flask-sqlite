"""問題1：/greet/山田 にアクセスすると、「こんにちは、山田さん」と表示する（URL の最後の部分が、名前になる）。
ヒント：@app.route('/greet/<name>') と書くと、<name> の部分が、関数の引数になる"""
from flask import Flask

app = Flask(__name__)


if __name__ == '__main__':
    app.run(debug=True)
