"""問題2の解答"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.post('/api/items')
def create_item():
    data = request.get_json(silent=True)
    name = data.get('name') if isinstance(data, dict) else None
    if not isinstance(name, str) or not name.strip():
        return jsonify(error='name は必須です'), 400
    item = {'id': max([i['id'] for i in ITEMS], default=0) + 1, 'name': name.strip()}
    ITEMS.append(item)
    return jsonify(item), 201


if __name__ == '__main__':
    app.run(debug=True)
