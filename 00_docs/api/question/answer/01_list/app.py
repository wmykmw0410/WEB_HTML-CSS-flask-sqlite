"""問題1の解答"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.get('/api/items')
def list_items():
    return jsonify(ITEMS)


if __name__ == '__main__':
    app.run(debug=True)
