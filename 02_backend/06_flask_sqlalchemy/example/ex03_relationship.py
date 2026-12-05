"""1対多のリレーション（画面なし）。実行すると、種別とお問い合わせを作って、属性をたどって取り出す"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class Category(db.Model):
    id       = db.Column(db.Integer, primary_key=True)
    label    = db.Column(db.String(50), nullable=False)
    contacts = db.relationship('Contact', backref='category')   # 1 → 多。Contact 側には category が作られる


class Contact(db.Model):
    id          = db.Column(db.Integer, primary_key=True)
    name        = db.Column(db.String(50), nullable=False)
    category_id = db.Column(db.Integer, db.ForeignKey('category.id'), nullable=False)   # 外部キー


with app.app_context():
    db.create_all()

    work = Category(label='お仕事のご相談')
    feedback = Category(label='作品へのご感想')
    db.session.add_all([work, feedback])
    db.session.add_all([
        Contact(name='佐藤 花子', category=work),     # category=… で、関連づける（category_id は自動で入る）
        Contact(name='高橋 健', category=work),
        Contact(name='鈴木 一郎', category=feedback),
    ])
    db.session.commit()

    for contact in Contact.query.all():
        print(contact.name, '→', contact.category.label)          # 多 → 1：属性をたどるだけ（JOIN は書かない）

    print('お仕事のご相談：', [c.name for c in work.contacts])       # 1 → 多：リストで取り出せる
