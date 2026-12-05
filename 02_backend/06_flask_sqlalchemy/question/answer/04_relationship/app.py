"""問題4の解答"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'   # メモリ上のデータベース（問題の確認用）
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class Author(db.Model):
    id    = db.Column(db.Integer, primary_key=True)
    name  = db.Column(db.String(50), nullable=False)
    books = db.relationship('Book', backref='author')   # 1 → 多。Book 側には author が作られる


class Book(db.Model):
    id        = db.Column(db.Integer, primary_key=True)
    title     = db.Column(db.String(100), nullable=False)
    author_id = db.Column(db.Integer, db.ForeignKey('author.id'), nullable=False)


def book_titles(author_name):
    author = Author.query.filter_by(name=author_name).first()
    if author is None:
        return []
    return [b.title for b in sorted(author.books, key=lambda b: b.id)]
