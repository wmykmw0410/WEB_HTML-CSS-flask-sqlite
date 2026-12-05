"""問題4の解答"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.put('/api/items/<int:item_id>')
def update_item(item_id):
    item = find(item_id)
    if item is None:
        return jsonify(error='見つかりません'), 404
    data = request.get_json(silent=True)
    name = data.get('name') if isinstance(data, dict) else None
    if not isinstance(name, str) or not name.strip():
        return jsonify(error='name は必須です'), 400
    item['name'] = name.strip()
    return jsonify(item)


if __name__ == '__main__':
    app.run(debug=True)
