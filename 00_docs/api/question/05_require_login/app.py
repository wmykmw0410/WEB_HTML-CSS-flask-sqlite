"""問題5：書き込み（POST・PUT・DELETE）は、ログインした人だけにする。読み取り（GET）は、誰でもよい。
未ログインで書き込もうとしたら、{"error": "ログインが必要です"} を、ステータスコード 401 で返す（ログイン画面へは移動させない）。
ここでは、/login-demo にアクセスすると、ログイン済みになる（session['admin'] = True）簡易版を使う。
ヒント：@app.before_request の関数が、値を返すと、その場でレスポンスになる（ルートの関数は呼ばれない）。メソッドは request.method"""
from flask import Flask, jsonify, request, session

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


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
