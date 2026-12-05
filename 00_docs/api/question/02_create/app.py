"""問題2：POST /api/items で、{"name": "ぶどう"} のような JSON を受け取って、ITEMS に追加する。
  成功：追加したもの（id は、いまの最大の id + 1）を JSON で返し、ステータスコードは 201
  name が無い・文字列でない・空のとき：{"error": "name は必須です"} を、400 で返す
ヒント：request.get_json(silent=True)（JSON でなければ None）。
確認：curl -i -X POST http://127.0.0.1:5000/api/items -H "Content-Type: application/json" -d '{"name": "ぶどう"}'"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.post('/api/items')
def create_item():
    return jsonify({}), 200


if __name__ == '__main__':
    app.run(debug=True)
