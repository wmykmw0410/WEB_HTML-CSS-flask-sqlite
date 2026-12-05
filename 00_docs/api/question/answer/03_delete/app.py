"""問題3の解答"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.delete('/api/items/<int:item_id>')
def delete_item(item_id):
    item = find(item_id)
    if item is None:
        return jsonify(error='見つかりません'), 404
    ITEMS.remove(item)
    return '', 204


if __name__ == '__main__':
    app.run(debug=True)
