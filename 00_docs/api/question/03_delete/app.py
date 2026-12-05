"""問題3：DELETE /api/items/<id> で、その番号の ITEMS を削除する。
  成功：中身なしで、ステータスコード 204
  見つからないとき：{"error": "見つかりません"} を、404 で返す
ヒント：中身なしで返すときは、return '', 204。見つける関数 find は用意してある"""
from flask import Flask, jsonify, request

app = Flask(__name__)

ITEMS = [{'id': 1, 'name': 'りんご'}, {'id': 2, 'name': 'みかん'}]


def find(item_id):
    return next((i for i in ITEMS if i['id'] == item_id), None)


@app.delete('/api/items/<int:item_id>')
def delete_item(item_id):
    return '', 200


if __name__ == '__main__':
    app.run(debug=True)
