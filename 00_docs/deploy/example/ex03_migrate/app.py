"""Flask-Migrate の例。データを残したまま、テーブルの構造を変える。
手順は deploy/README.md の 8 節。このフォルダで、次を実行する：
    export FLASK_APP=app.py
    flask db init
    flask db migrate -m "create work"
    flask db upgrade
    （そのあと、下の is_featured の行の # を外して）
    flask db migrate -m "add is_featured"
    flask db upgrade
"""
from flask import Flask
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///migrate_example.sqlite'   # instance フォルダに作られる
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
migrate = Migrate(app, db)   # これで、flask db … のコマンドが使える


class Work(db.Model):
    id    = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    # is_featured = db.Column(db.Boolean, nullable=False, server_default='0')   # あとから足す列（既存の行にも、値が入るように server_default を付ける）
