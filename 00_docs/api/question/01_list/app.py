"""問題1：GET /api/items で、ITEMS を JSON で返す（ステータスコードは 200）。
確認：ブラウザで開く／curl -i http://127.0.0.1:5000/api/items。Content-Type が application/json になっているか見る"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


if __name__ == '__main__':
    app.run(debug=True)
