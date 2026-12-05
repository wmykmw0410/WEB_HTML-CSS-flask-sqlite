"""Flask-SQLAlchemy の CRUD（画面なし）。実行すると、メモリ上のデータベースで、追加・取得・更新・削除をする"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'   # メモリ上だけの一時的なデータベース
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class News(db.Model):
    __tablename__ = 'news'

    id   = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(10), nullable=False)
    text = db.Column(db.String(200), nullable=False)


with app.app_context():   # ルートの外で db を使うときは、これが要る
    db.create_all()

    # 追加（Create）：add でためて、commit で反映する
    db.session.add(News(date='2026-10-01', text='サイトを更新しました'))
    db.session.add(News(date='2026-10-05', text='ブログを始めました'))
    db.session.commit()

    # 取得（Read）
    for item in News.query.order_by(News.date.desc()).all():
        print(item.id, item.date, item.text)
    print('件数：', News.query.count())
    print('最初の1件：', News.query.filter_by(date='2026-10-05').first().text)

    # 更新（Update）：属性を書き換えて、commit
    item = db.session.get(News, 1)
    item.text = 'サイトをリニューアルしました'
    db.session.commit()
    print('更新後：', db.session.get(News, 1).text)

    # 削除（Delete）
    db.session.delete(db.session.get(News, 2))
    db.session.commit()
    print('削除後の件数：', News.query.count())
