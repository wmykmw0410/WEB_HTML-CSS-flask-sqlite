"""問題4：Gunicorn で動かすための入口、wsgi.py を書く。
  gunicorn wsgi:app で起動できるように、wsgi.py の中に、app という名前で Flask アプリを置く（app.py の create_app() を使う）。
このファイル（app.py）は、変えない。wsgi.py の TODO を埋める。
確認：SECRET_KEY=abc gunicorn wsgi:app を、このフォルダで実行して、curl http://127.0.0.1:8000/ で「公開用のアプリです」が返る"""
import os

from flask import Flask


def create_app():
    app = Flask(__name__)
    secret_key = os.environ.get('SECRET_KEY')
    if not secret_key:
        raise RuntimeError('SECRET_KEY を設定してください')
    app.config['SECRET_KEY'] = secret_key

    @app.route('/')
    def index():
        return '公開用のアプリです'

    return app
