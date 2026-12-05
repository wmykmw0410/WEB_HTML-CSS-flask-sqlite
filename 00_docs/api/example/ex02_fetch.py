"""JavaScript の fetch で API を使う。/ を開き、追加・削除を試す（ページは再読み込みされない）"""
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

WORKS = [{'id': 1, 'title': 'メモ帳アプリ'}, {'id': 2, 'title': 'ポートフォリオサイト'}]


@app.route('/')
def index():
    return render_template('ex02_page.html')


@app.get('/api/works')
def list_works():
    return jsonify(WORKS)


@app.post('/api/works')
def create_work():
    data = request.get_json(silent=True)
    if not isinstance(data, dict) or not str(data.get('title', '')).strip():
        return jsonify(error='title は必須です'), 400
    work = {'id': max([w['id'] for w in WORKS], default=0) + 1, 'title': data['title'].strip()}
    WORKS.append(work)
    return jsonify(work), 201


@app.delete('/api/works/<int:work_id>')
def delete_work(work_id):
    work = next((w for w in WORKS if w['id'] == work_id), None)
    if work is None:
        return jsonify(error='作品が見つかりません'), 404
    WORKS.remove(work)
    return '', 204


if __name__ == '__main__':
    app.run(debug=True)
