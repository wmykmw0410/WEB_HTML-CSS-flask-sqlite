"""03_template の練習問題。README の「7. 練習問題」を見ながら、templates/ にファイルを足していく"""
from flask import Flask, abort, render_template

# CSS・画像は、00_my_app の static を共有して使う
app = Flask(__name__, static_folder='../../00_my_app/app/static')

WORKS = [
    {'id': 1, 'title': 'メモ帳アプリ', 'date': '2026年9月', 'tags': ['JavaScript', 'Python'],
     'description': 'ブラウザだけで動くメモ帳を、Flask のサーバー版に作り替えた。',
     'detail': 'メモの追加・編集・削除ができるアプリ。最初は localStorage に保存する版を作り、あとから Flask に作り替えた。',
     'points': ['データの保存担当と画面担当でファイルを分けた', 'ピン留めは fetch() でサーバーと通信する']},
    {'id': 2, 'title': 'ポートフォリオサイト', 'date': '2026年8月', 'tags': ['HTML/CSS', 'JavaScript'],
     'description': 'このサイト。スマホ表示に対応した。',
     'detail': 'HTML・CSS・JavaScript だけで作った静的なサイト。',
     'points': ['CSS 変数で色をまとめた', 'ハンバーガーメニューを付けた']},
    {'id': 3, 'title': '蔵書管理ツール', 'date': '2026年5月', 'tags': ['Python'],
     'description': '手持ちの本を CSV で管理するコマンドラインツール。',
     'detail': '本の追加・検索・一覧ができるツール。',
     'points': ['関数に分けて、読みやすくした']},
]


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/works')
def works():
    # 練習1・2：templates/works.html を作って、works という名前で WORKS を渡す
    return 'templates/works.html を作って、render_template で表示しましょう'


@app.route('/works/<int:work_id>')
def work_detail(work_id):
    # 練習3：templates/work_detail.html を作って、work という名前で、該当する作品を渡す（無ければ 404）
    return 'templates/work_detail.html を作って、render_template で表示しましょう'


if __name__ == '__main__':
    app.run(debug=True)
