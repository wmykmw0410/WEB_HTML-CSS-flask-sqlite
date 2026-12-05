"""問題2：/sum に、フォームの a と b を POST で送ると、2つの整数の合計を表示する。
a か b が、整数でない（または無い）ときは、「整数を入力してください」と、ステータスコード 400 で返す。
確認：curl -i -X POST -d "a=3&b=4" http://127.0.0.1:5000/sum
ヒント：request.form.get('a')。int() は、整数にできないと ValueError になる（try / except）"""
from flask import Flask, request

app = Flask(__name__)


@app.route('/sum')
def sum_route():
    return ''


if __name__ == '__main__':
    app.run(debug=True)
