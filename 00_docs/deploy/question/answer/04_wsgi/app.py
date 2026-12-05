"""問題4の解答（app.py は、変えない）"""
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
