"""Gunicorn で動かす最小の例。app.run() は、書かない（起動は Gunicorn がする）"""
import os

from flask import Flask


def create_app() -> Flask:
    app = Flask(__name__)
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key')

    @app.route('/')
    def index():
        return 'Gunicorn で動いています'

    return app
