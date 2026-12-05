"""JSON を返す API。読むだけなら誰でも、書き込み（POST・PUT・DELETE）はログインが必要"""
import re

from flask import Blueprint, jsonify, request
from flask_login import current_user

from models import News, Work, db

api_bp = Blueprint('api', __name__, url_prefix='/api')


@api_bp.before_request
def require_login_for_write():
    """GET は誰でも使える。書き込みは、未ログインなら 401 を JSON で返す（API は画面ではないので、ログイン画面へは飛ばさない）"""
    if request.method != 'GET' and not current_user.is_authenticated:
        return jsonify(error='ログインが必要です'), 401


def error(message: str, status: int):
    return jsonify(error=message), status


def validate_work(data, partial: bool = False) -> tuple[dict, str | None]:
    """リクエストの JSON を確認して、使える値だけを返す。問題があれば、2つ目にメッセージを返す"""
    if not isinstance(data, dict):
        return {}, 'JSON のオブジェクトを送ってください'
    clean: dict = {}
    limits = {'title': 100, 'description': 200, 'detail': 1000}
    for key in ('title', 'date', 'description', 'detail'):
        if key not in data:
            if not partial and key != 'detail':
                return {}, f'{key} は必須です'
            continue
        value = data[key]
        if not isinstance(value, str) or (key != 'detail' and not value.strip()):
            return {}, f'{key} は文字列にしてください'
        if len(value) > limits.get(key, 7):
            return {}, f'{key} が長すぎます'
        if key == 'date' and not re.fullmatch(r'\d{4}-(0[1-9]|1[0-2])', value):
            return {}, 'date は 2026-09 の形にしてください'
        clean[key] = value.strip()
    for key, column in (('tags', 'tags'), ('points', 'points')):
        if key in data:
            value = data[key]
            if not isinstance(value, list) or not all(isinstance(v, str) for v in value):
                return {}, f'{key} は、文字列の配列にしてください'
            clean[column] = (',' if key == 'tags' else '\n').join(v.strip() for v in value if v.strip())
    return clean, None


@api_bp.get('/works')
def list_works():
    query = Work.query
    tag = request.args.get('tag')   # ?tag=Python で絞り込む
    works = query.order_by(Work.date.desc(), Work.id.desc()).all()
    if tag:
        works = [w for w in works if tag in w.tag_list]
    return jsonify([w.to_dict() for w in works])


@api_bp.post('/works')
def create_work():
    data, problem = validate_work(request.get_json(silent=True))
    if problem:
        return error(problem, 400)
    work = Work(**data)
    db.session.add(work)
    db.session.commit()
    return jsonify(work.to_dict()), 201   # 201 Created


@api_bp.get('/works/<int:work_id>')
def get_work(work_id: int):
    work = db.session.get(Work, work_id)
    return jsonify(work.to_dict()) if work else error('作品が見つかりません', 404)


@api_bp.put('/works/<int:work_id>')
def update_work(work_id: int):
    work = db.session.get(Work, work_id)
    if work is None:
        return error('作品が見つかりません', 404)
    data, problem = validate_work(request.get_json(silent=True), partial=True)   # 送った項目だけを更新する
    if problem:
        return error(problem, 400)
    for key, value in data.items():
        setattr(work, key, value)
    db.session.commit()
    return jsonify(work.to_dict())


@api_bp.delete('/works/<int:work_id>')
def delete_work(work_id: int):
    work = db.session.get(Work, work_id)
    if work is None:
        return error('作品が見つかりません', 404)
    db.session.delete(work)
    db.session.commit()
    return '', 204   # 204 No Content（返す中身は無い）


@api_bp.get('/news')
def list_news():
    items = News.query.order_by(News.date.desc(), News.id.desc()).all()
    return jsonify([n.to_dict() for n in items])
