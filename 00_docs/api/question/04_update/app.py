"""問題4：PUT /api/items/<id> で、{"name": "新しい名前"} を受け取って、その番号の name を更新する。
  成功：更新後のものを JSON で返す（200）
  見つからない：{"error": "見つかりません"} を 404 ／ name が正しくない（無い・文字列でない・空）：{"error": "name は必須です"} を 400
ヒント：先に「見つからない」を確認して、次に「入力の確認」をする（順番の違いで、返すステータスが変わる）"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.put('/api/items/<int:item_id>')
def update_item(item_id):
    return jsonify({}), 200


if __name__ == '__main__':
    app.run(debug=True)
