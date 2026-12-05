"""問題1：Contact モデル（お問い合わせ）を書く。
  id：整数の主キー ／ name：50文字までの文字列（空を許さない） ／ email：200文字までの文字列（空を許さない）
  message：1000文字までの文字列（空を許さない） ／ is_read：真偽値。指定しなければ False
確認：python app.py（「OK」と表示されれば成功）"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'   # メモリ上のデータベース（問題の確認用）
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


# ここに、Contact モデルを書く


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        contact = Contact(name='佐藤', email='a@example.com', message='こんにちは')
        db.session.add(contact)
        db.session.commit()
        print('OK' if contact.is_read is False else 'is_read の初期値が False になっていません')
