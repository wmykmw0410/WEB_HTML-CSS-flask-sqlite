"""deploy の練習問題の解答：公開できる形（設定は環境変数、create_app あり、debug は環境変数で）"""
import os

from flask import Flask
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class News(db.Model):
    id   = db.Column(db.Integer, primary_key=True)
    text = db.Column(db.String(200), nullable=False)


def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__)

    # 練習1：SECRET_KEY は環境変数から。無ければ起動を止める（テストなどでは config で渡せる）
    secret_key = os.environ.get('SECRET_KEY')
    if not secret_key and not (config and config.get('SECRET_KEY')):
        raise RuntimeError('環境変数 SECRET_KEY を設定してください')
    app.config['SECRET_KEY'] = secret_key

    # 練習2：DATABASE_URL があれば使う。postgres:// は postgresql:// に直す。無ければ SQLite
    uri = os.environ.get('DATABASE_URL', 'sqlite:///answer09.sqlite')
    if uri.startswith('postgres://'):
        uri = uri.replace('postgres://', 'postgresql://', 1)
    app.config['SQLALCHEMY_DATABASE_URI'] = uri
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    if config:
        app.config.update(config)

    db.init_app(app)
    with app.app_context():
        db.create_all()

    @app.route('/')
    def index():
        return f'お知らせ：{News.query.count()}件'

    return app


if __name__ == '__main__':
    # 練習1：debug は FLASK_DEBUG=1 のときだけ
    create_app().run(debug=os.environ.get('FLASK_DEBUG') == '1')
