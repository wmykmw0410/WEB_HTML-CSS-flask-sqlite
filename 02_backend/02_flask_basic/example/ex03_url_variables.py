"""URL の中の変数。/works/1 ・ /works/2 ・ /works/abc を開き、/search?q=Python も試す"""
from flask import Flask, request

app = Flask(__name__)

WORKS = {1: 'メモ帳アプリ', 2: 'ポートフォリオサイト', 3: 'カフェのランディングページ'}


@app.route('/works/<int:work_id>')   # int：整数のときだけ当てはまる（/works/abc は 404）
def work_detail(work_id):
    return f'作品{work_id}：{WORKS.get(work_id, "（ありません）")}'


@app.route('/search')
def search():
    keyword = request.args.get('q', '')   # /search?q=Python の q（無ければ空文字）
    return f'検索：{keyword}'


if __name__ == '__main__':
    app.run(debug=True)
