"""07_login の練習問題。06 のお知らせ管理を、管理者だけが使えるようにする。README の「6. 練習問題」を見ながら、書き足していく"""
from urllib.parse import urlparse

from flask import Flask, abort, flash, redirect, render_template, request, url_for
from flask_login import LoginManager, UserMixin, current_user, login_required, login_user, logout_user
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import FlaskForm
from flask_wtf.csrf import CSRFProtect
from werkzeug.security import check_password_hash, generate_password_hash
from wtforms import PasswordField, StringField
from wtforms.validators import DataRequired, Length

app = Flask(__name__, static_folder='../../00_my_app/app/static')   # CSS は 00_my_app の static を共有して使う
app.config['SECRET_KEY'] = 'dev-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///challenge07.sqlite'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
CSRFProtect(app)   # すべての POST に CSRF 対策をかける。テンプレートで {{ csrf_token() }} も使えるようになる

login_manager = LoginManager(app)
login_manager.login_view = 'login'   # 未ログインで @login_required のページを開くと、login へ移動する


class News(db.Model):
    id   = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(10), nullable=False)
    text = db.Column(db.String(200), nullable=False)


# 練習1：User モデル。UserMixin を継承し、id・username（重複なし）・password（ハッシュ）を持つ。
#        set_password(raw) と check_password(raw) のメソッドも書く（generate_password_hash・check_password_hash）


@login_manager.user_loader
def load_user(user_id):
    # 練習2：Cookie の中の id から、ユーザーを取り出して返す（db.session.get）
    return None


class NewsForm(FlaskForm):
    date = StringField('日付（例：2026-10-01）', validators=[DataRequired(), Length(min=10, max=10)])
    text = StringField('内容', validators=[DataRequired(), Length(max=200)])


class LoginForm(FlaskForm):
    username = StringField('ユーザー名', validators=[DataRequired()])
    password = PasswordField('パスワード', validators=[DataRequired()])


with app.app_context():
    db.create_all()
    # 練習1：admin というユーザーが無いときだけ、パスワード admin1234 で作る


@app.route('/news')
def news_list():
    items = News.query.order_by(News.date.desc(), News.id.desc()).all()
    return render_template('news.html', items=items)


# 練習3：ここから下の、追加・編集・削除に、@login_required を付ける
@app.route('/news/new', methods=['GET', 'POST'])
def news_new():
    form = NewsForm()
    if form.validate_on_submit():
        db.session.add(News(date=form.date.data, text=form.text.data))
        db.session.commit()
        flash('お知らせを追加しました。')
        return redirect(url_for('news_list'))
    return render_template('news_form.html', form=form)


@app.route('/news/<int:news_id>/edit', methods=['GET', 'POST'])
def news_edit(news_id):
    item = db.session.get(News, news_id) or abort(404)
    form = NewsForm(obj=item)
    if form.validate_on_submit():
        form.populate_obj(item)
        db.session.commit()
        flash('お知らせを更新しました。')
        return redirect(url_for('news_list'))
    return render_template('news_form.html', form=form)


@app.route('/news/<int:news_id>/delete', methods=['POST'])
def news_delete(news_id):
    item = db.session.get(News, news_id) or abort(404)
    db.session.delete(item)
    db.session.commit()
    flash('お知らせを削除しました。')
    return redirect(url_for('news_list'))


# 練習2：ログイン。ユーザー名とパスワードを確認して、login_user する。成功したら、一覧へ
#        練習5（発展）：?next= があれば、安全なときだけ、そこへ移動する
@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    return render_template('login.html', form=form)


# 練習2：ログアウト。logout_user して、一覧へ
@app.route('/logout')
def logout():
    return redirect(url_for('news_list'))


if __name__ == '__main__':
    app.run(debug=True)
