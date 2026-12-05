"""API の基本（データベースは使わず、メモリ上のリスト）。ブラウザで /api/works を開く。追加・更新・削除は curl で試す"""
from flask import Flask, jsonify, request

app = Flask(__name__)

WORKS = [
    {'id': 1, 'title': 'メモ帳アプリ', 'tags': ['JavaScript', 'Python']},
    {'id': 2, 'title': 'ポートフォリオサイト', 'tags': ['HTML/CSS', 'JavaScript']},
]


def find(work_id):
    return next((w for w in WORKS if w['id'] == work_id), None)


@app.get('/api/works')
def list_works():
    return jsonify(WORKS)


@app.get('/api/works/<int:work_id>')
def get_work(work_id):
    work = find(work_id)
    return jsonify(work) if work else (jsonify(error='作品が見つかりません'), 404)


@app.post('/api/works')
def create_work():
    data = request.get_json(silent=True)   # JSON でなければ、エラーにせず None
    if not isinstance(data, dict) or not str(data.get('title', '')).strip():
        return jsonify(error='title は必須です'), 400
    work = {'id': max([w['id'] for w in WORKS], default=0) + 1, 'title': data['title'].strip(), 'tags': data.get('tags', [])}
    WORKS.append(work)
    return jsonify(work), 201   # 201 Created


@app.put('/api/works/<int:work_id>')
def update_work(work_id):
    work = find(work_id)
    if work is None:
        return jsonify(error='作品が見つかりません'), 404
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error='JSON を送ってください'), 400
    work.update({k: data[k] for k in ('title', 'tags') if k in data})   # 送った項目だけを更新する
    return jsonify(work)


@app.delete('/api/works/<int:work_id>')
def delete_work(work_id):
    work = find(work_id)
    if work is None:
        return jsonify(error='作品が見つかりません'), 404
    WORKS.remove(work)
    return '', 204   # 204 No Content（返す中身は無い）


if __name__ == '__main__':
    app.run(debug=True)
