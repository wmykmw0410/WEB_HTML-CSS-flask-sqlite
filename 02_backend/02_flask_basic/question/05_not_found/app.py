"""問題5：/works/1 と /works/2 は、作品のタイトルを表示する。存在しない番号（/works/99）は、
「ページが見つかりません」と表示して、ステータスコード 404 を返す。
ヒント：abort(404) と、@app.errorhandler(404)。エラーページにも、ステータスコード（404）を返す"""
from flask import Flask, abort

app = Flask(__name__)

WORKS = {1: 'メモ帳アプリ', 2: 'ポートフォリオサイト'}


@app.route('/works/<int:work_id>')
def work_detail(work_id):
    return WORKS[work_id]


if __name__ == '__main__':
    app.run(debug=True)
