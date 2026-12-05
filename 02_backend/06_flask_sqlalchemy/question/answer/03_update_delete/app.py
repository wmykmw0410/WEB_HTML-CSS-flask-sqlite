"""問題3の解答"""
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
    contact = db.session.get(Contact, contact_id)
    if contact is None:
        return False
    contact.is_read = True
    db.session.commit()
    return True


def delete_contact(contact_id):
    contact = db.session.get(Contact, contact_id)
    if contact is None:
        return False
    db.session.delete(contact)
    db.session.commit()
    return True
