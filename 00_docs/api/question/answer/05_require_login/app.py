"""問題5の解答"""
from flask import Flask, jsonify, request, session

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.before_request
def require_login_for_write():
    if request.method != 'GET' and request.endpoint != 'login_demo' and not session.get('admin'):
        return jsonify(error='ログインが必要です'), 401


@app.route('/login-demo')
def login_demo():
    session['admin'] = True
    return 'ログインしました'


@app.get('/api/items')
def list_items():
    return jsonify(ITEMS)


@app.post('/api/items')
def create_item():
    item = {'id': max([i['id'] for i in ITEMS], default=0) + 1, 'name': (request.get_json(silent=True) or {}).get('name', '')}
    ITEMS.append(item)
    return jsonify(item), 201


if __name__ == '__main__':
    app.run(debug=True)
