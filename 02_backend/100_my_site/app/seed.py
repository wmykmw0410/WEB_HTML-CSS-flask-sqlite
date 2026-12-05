"""初期データを入れる：管理者（admin / admin1234）、作品（static/data/works.json）、お知らせ、お問い合わせの例。すでにあれば何もしない"""
import json
import os
from datetime import date

from app import app, base_dir
from models import Contact, News, User, Work, db


def main() -> None:
    with app.app_context():
        if User.query.filter_by(username='admin').first():
            print('admin ユーザーは、すでにあります')
            return
        admin = User(username='admin')
        admin.set_password(os.environ.get('ADMIN_PASSWORD', 'admin1234'))
        db.session.add(admin)

        with open(os.path.join(base_dir, 'static', 'data', 'works.json'), encoding='utf-8') as f:
            for w in reversed(json.load(f)):   # 古い順に入れると、id が古い順になる
                db.session.add(Work(title=w['title'], date=w['date'], tags=','.join(w['tags']),
                                    description=w['description'], detail=w['detail'], points='\n'.join(w['points'])))

        db.session.add_all([
            News(date=date(2026, 10, 1), text='サイトにタブ・モーダル・スライドショーを追加しました。'),
            News(date=date(2026, 9, 20), text='制作実績に「メモ帳アプリ」を追加しました。'),
            News(date=date(2026, 8, 31), text='このサイトを公開しました。'),
        ])
        db.session.add_all([
            Contact(name='佐藤 花子', email='hanako@example.com', category='work', message='ホームページ制作についてご相談したいです。ご都合のよい日時を教えてください。'),
            Contact(name='鈴木 一郎', email='ichiro@example.com', category='feedback', message='制作実績のスライドショーが見やすくて、参考になりました。', is_read=True),
        ])
        db.session.commit()
        print('管理者 admin / admin1234、作品、お知らせ、お問い合わせの例を作りました')


if __name__ == '__main__':
    main()
