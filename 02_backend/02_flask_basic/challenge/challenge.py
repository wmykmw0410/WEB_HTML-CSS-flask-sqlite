"""02_flask_basic の練習問題。README の「7. 練習問題」を見ながら、書き足していく"""
from flask import Flask, abort, request

app = Flask(__name__)

WORKS = [
    {'id': 1, 'title': 'メモ帳アプリ', 'tags': ['JavaScript', 'Python'], 'description': 'ブラウザだけで動くメモ帳を、Flask のサーバー版に作り替えた。'},
    {'id': 2, 'title': 'ポートフォリオサイト', 'tags': ['HTML/CSS', 'JavaScript'], 'description': 'このサイト。スマホ表示に対応した。'},
    {'id': 3, 'title': 'カフェのランディングページ', 'tags': ['HTML/CSS'], 'description': '架空のカフェの紹介ページ。'},
    {'id': 4, 'title': 'タイピング練習ゲーム', 'tags': ['JavaScript'], 'description': 'キーボードのイベントを使ったミニゲーム。'},
    {'id': 5, 'title': '蔵書管理ツール', 'tags': ['Python'], 'description': '手持ちの本を CSV で管理するコマンドラインツール。'},
]


# 練習1：/ でサイト名、/works で作品のタイトルをすべて表示する


# 練習2：/works/<int:work_id> で、タイトルと説明を表示する（無い番号は 404）


# 練習3：404 のときに、「ページが見つかりません」と、一覧へのリンクを表示する


# 練習4：/works?tag=Python で、そのタグの作品だけを表示する（練習1の /works を書き換える）


if __name__ == '__main__':
    app.run(debug=True)
