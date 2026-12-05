"""問題4：templates/profile.html を書く。フィルター（|）を使って、次の4行を表示する。
  ① コード名の大文字：{{ code }} を大文字にする（python → PYTHON）
  ② 使える技術の数：「技術は3つ」（tags の件数。length）
  ③ 技術の一覧：「HTML / CSS / Python」（join(' / ')）
  ④ ニックネーム：nickname が無いとき（None のとき）は「未設定」と表示する（default）
各行は、<p> で書く
ヒント：値が None のときは、default('未設定', true) のように、2つ目の引数に true を付ける（付けないと、「値が渡されていない」ときだけ働く）"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('profile.html', code='python', tags=['HTML', 'CSS', 'Python'], nickname=None)


if __name__ == '__main__':
    app.run(debug=True)
