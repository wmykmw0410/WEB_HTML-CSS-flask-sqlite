from datetime import datetime

from flask_login import UserMixin
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import check_password_hash, generate_password_hash

db = SQLAlchemy()


class User(UserMixin, db.Model):
    """管理者（サイトの持ち主）。来訪者の登録機能は無く、seed.py で作る"""
    __tablename__ = 'users'

    id       = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), nullable=False, unique=True)
    password = db.Column(db.String(256), nullable=False)   # ハッシュ化したパスワード

    def set_password(self, raw: str) -> None:
        self.password = generate_password_hash(raw)

    def check_password(self, raw: str) -> bool:
        return check_password_hash(self.password, raw)


class Work(db.Model):
    """制作実績（13_homepage の data/works.json の1件分）"""
    __tablename__ = 'works'

    id          = db.Column(db.Integer, primary_key=True)
    title       = db.Column(db.String(100), nullable=False)
    date        = db.Column(db.String(7), nullable=False)        # 2026-09 の形
    tags        = db.Column(db.String(200), nullable=False, default='')    # カンマ区切り：HTML/CSS,JavaScript
    description = db.Column(db.String(200), nullable=False)      # 一覧に出る短い説明
    detail      = db.Column(db.String(1000), nullable=False, default='')
    points      = db.Column(db.String(1000), nullable=False, default='')   # 工夫した点。1行に1つ

    @property
    def tag_list(self) -> list[str]:
        return [t.strip() for t in self.tags.split(',') if t.strip()]

    @property
    def point_list(self) -> list[str]:
        return [p.strip() for p in self.points.splitlines() if p.strip()]

    def to_dict(self) -> dict:
        """API で返す形。works.json と同じ項目に、id を足したもの"""
        return {'id': self.id, 'title': self.title, 'date': self.date, 'tags': self.tag_list,
                'description': self.description, 'detail': self.detail, 'points': self.point_list}


class News(db.Model):
    """トップページのお知らせ"""
    __tablename__ = 'news'

    id   = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.Date, nullable=False)
    text = db.Column(db.String(200), nullable=False)

    def to_dict(self) -> dict:
        return {'id': self.id, 'date': self.date.isoformat(), 'text': self.text}


class Contact(db.Model):
    """お問い合わせフォームから届いた内容"""
    __tablename__ = 'contacts'

    id         = db.Column(db.Integer, primary_key=True)
    name       = db.Column(db.String(50), nullable=False)
    email      = db.Column(db.String(200), nullable=False)
    category   = db.Column(db.String(20), nullable=False)
    message    = db.Column(db.String(1000), nullable=False)
    is_read    = db.Column(db.Boolean, nullable=False, default=False)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.now)
