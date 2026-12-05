"""問題1の解答"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'   # メモリ上のデータベース（問題の確認用）
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class Contact(db.Model):
    id      = db.Column(db.Integer, primary_key=True)
    name    = db.Column(db.String(50), nullable=False)
    email   = db.Column(db.String(200), nullable=False)
    message = db.Column(db.String(1000), nullable=False)
    is_read = db.Column(db.Boolean, nullable=False, default=False)


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        contact = Contact(name='佐藤', email='a@example.com', message='こんにちは')
        db.session.add(contact)
        db.session.commit()
        print('OK' if contact.is_read is False else 'is_read の初期値が False になっていません')
