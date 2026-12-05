"""問題3：次の2つの関数を書く（Contact モデルは用意してある）。どちらも、見つからないときは False、成功したときは True を返す。
  mark_read(contact_id)       … 指定した番号のお問い合わせを、既読（is_read = True）にする
  delete_contact(contact_id)  … 指定した番号のお問い合わせを、削除する
ヒント：db.session.get(Contact, id)。更新は属性を書き換えて commit、削除は delete して commit"""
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


def mark_read(contact_id):
    return False


def delete_contact(contact_id):
    return False
