"""問題5の解答"""
from flask import Flask, abort

app = Flask(__name__)

WORKS = {1: 'メモ帳アプリ', 2: 'ポートフォリオサイト'}


@app.route('/works/<int:work_id>')
def work_detail(work_id):
    if work_id not in WORKS:
        abort(404)
    return WORKS[work_id]


@app.errorhandler(404)
def not_found(error):
    return 'ページが見つかりません', 404


if __name__ == '__main__':
    app.run(debug=True)
