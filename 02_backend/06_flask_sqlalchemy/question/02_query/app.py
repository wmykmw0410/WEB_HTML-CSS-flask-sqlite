"""問題2：次の2つの関数を書く（Contact モデルは用意してある）。
  unread_count()           … 未読（is_read が False）のお問い合わせの件数
  contacts_by_name(word)   … name に word を含むお問い合わせの、name のリスト（id の小さい順）
 ヒント：Contact.query.filter_by(…).count()、Contact.query.filter(Contact.name.like(f'%{word}%'))…"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'   # メモリ上のデータベース（問題の確認用）
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class Contact(db.Model):
    id      = db.Column(db.Integer, primary_key=True)
    name    = db.Column(db.String(50), nullable=False)
    message = db.Column(db.String(1000), nullable=False)
    is_read = db.Column(db.Boolean, nullable=False, default=False)


def unread_count():
    return 0


def contacts_by_name(word):
    return []
