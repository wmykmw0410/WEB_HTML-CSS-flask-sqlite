"""06_flask_sqlalchemy の練習問題。README の「8. 練習問題」を見ながら、書き足していく"""
from flask import Flask, abort, flash, redirect, render_template, url_for
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import FlaskForm
from flask_wtf.csrf import CSRFProtect
from wtforms import StringField
from wtforms.validators import DataRequired, Length

app = Flask(__name__, static_folder='../../00_my_app/app/static')   # CSS は 00_my_app の static を共有して使う
app.config['SECRET_KEY'] = 'dev-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///challenge06.sqlite'   # instance フォルダに作られる
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
CSRFProtect(app)   # すべての POST に CSRF 対策をかける。テンプレートで {{ csrf_token() }} も使えるようになる


# 練習1：News モデル（id・date・text）を書く。date は String(10)、text は String(200)、どちらも空を許さない


class NewsForm(FlaskForm):
    date = StringField('日付（例：2026-10-01）', validators=[DataRequired(), Length(min=10, max=10)])
    text = StringField('内容', validators=[DataRequired(), Length(max=200)])


with app.app_context():
    # 練習1：db.create_all() でテーブルを作る
    pass


# 練習2：一覧。日付の新しい順に取り出して、news.html に items という名前で渡す
@app.route('/news')
def news_list():
    return 'News.query で取り出して、news.html を表示しましょう'


# 練習3：追加。form.validate_on_submit() が True なら、News を作って add・commit し、flash して、一覧へ redirect
@app.route('/news/new', methods=['GET', 'POST'])
def news_new():
    return 'NewsForm を使って、news_form.html を表示しましょう'


# 練習4：削除（POST のみ）。db.session.get で探し、無ければ abort(404)
@app.route('/news/<int:news_id>/delete', methods=['POST'])
def news_delete(news_id):
    return '削除してから、一覧へ redirect しましょう'


# 練習5（発展）：編集。NewsForm(obj=item) で、今の内容を入れたフォームを出す
@app.route('/news/<int:news_id>/edit', methods=['GET', 'POST'])
def news_edit(news_id):
    return '更新してから、一覧へ redirect しましょう'


if __name__ == '__main__':
    app.run(debug=True)
