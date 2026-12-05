"""問題4：Author（著者）と Book（本）は、1対多の関係（1人の著者が、複数の本を書く）。
(1) Author に、relationship で books を書く（Book 側から author でも、たどれるようにする）
(2) 関数 book_titles(author_name) を書く。その著者の本のタイトルのリストを、id の小さい順に返す（著者がいなければ、空のリスト）"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'   # メモリ上のデータベース（問題の確認用）
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class Author(db.Model):
    id    = db.Column(db.Integer, primary_key=True)
    name  = db.Column(db.String(50), nullable=False)
    # ここに、books（1 → 多）のリレーションを書く。Book 側には、author が使えるようにする（backref）


class Book(db.Model):
    id        = db.Column(db.Integer, primary_key=True)
    title     = db.Column(db.String(100), nullable=False)
    author_id = db.Column(db.Integer, db.ForeignKey('author.id'), nullable=False)


def book_titles(author_name):
    return []
