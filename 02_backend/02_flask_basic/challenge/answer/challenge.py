"""02_flask_basic の練習問題の解答"""
from flask import Flask, abort, request

app = Flask(__name__)

WORKS = [
    {'id': 1, 'title': 'メモ帳アプリ', 'tags': ['JavaScript', 'Python'], 'description': 'ブラウザだけで動くメモ帳を、Flask のサーバー版に作り替えた。'},
    {'id': 2, 'title': 'ポートフォリオサイト', 'tags': ['HTML/CSS', 'JavaScript'], 'description': 'このサイト。スマホ表示に対応した。'},
    {'id': 3, 'title': 'カフェのランディングページ', 'tags': ['HTML/CSS'], 'description': '架空のカフェの紹介ページ。'},
    {'id': 4, 'title': 'タイピング練習ゲーム', 'tags': ['JavaScript'], 'description': 'キーボードのイベントを使ったミニゲーム。'},
    {'id': 5, 'title': '蔵書管理ツール', 'tags': ['Python'], 'description': '手持ちの本を CSV で管理するコマンドラインツール。'},
]


# 練習1
@app.route('/')
def index():
    return '<h1>山田 太郎のポートフォリオ</h1><a href="/works">制作実績へ</a>'


# 練習1・4：タグの指定があれば、そのタグの作品だけにする
@app.route('/works')
def works():
    tag = request.args.get('tag')
    items = [w for w in WORKS if tag is None or tag in w['tags']]
    lines = ''.join(f'<li><a href="/works/{w["id"]}">{w["title"]}</a></li>' for w in items)
    return f'<h1>制作実績</h1><ul>{lines}</ul>'


# 練習2
@app.route('/works/<int:work_id>')
def work_detail(work_id):
    for work in WORKS:
        if work['id'] == work_id:
            return f'<h1>{work["title"]}</h1><p>{work["description"]}</p><a href="/works">一覧へ戻る</a>'
    abort(404)   # 見つからなかったときだけ、ここまで来る


# 練習3
@app.errorhandler(404)
def not_found(error):
    return '<h1>ページが見つかりません</h1><a href="/works">制作実績の一覧へ</a>', 404


if __name__ == '__main__':
    app.run(debug=True)
