"""エラーページ。/works/1 は表示され、/works/99 は 404 になる"""
from flask import Flask, abort

app = Flask(__name__)

WORKS = {1: 'メモ帳アプリ', 2: 'ポートフォリオサイト'}


@app.route('/works/<int:work_id>')
def work_detail(work_id):
    if work_id not in WORKS:
        abort(404)   # ここで処理を止めて、404 を返す
    return f'作品{work_id}：{WORKS[work_id]}'


@app.errorhandler(404)
def not_found(error):
    return '<h1>ページが見つかりません</h1>', 404   # ステータスコードも返す


if __name__ == '__main__':
    app.run(debug=True)
