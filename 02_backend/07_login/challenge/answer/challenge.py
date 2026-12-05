"""07_login の練習問題の解答"""
from urllib.parse import urlparse

from flask import Flask, abort, flash, redirect, render_template, request, url_for
from flask_login import LoginManager, UserMixin, current_user, login_required, login_user, logout_user
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import FlaskForm
from flask_wtf.csrf import CSRFProtect
from werkzeug.security import check_password_hash, generate_password_hash
from wtforms import PasswordField, StringField
from wtforms.validators import DataRequired, Length

app = Flask(__name__, static_folder='../../../00_my_app/app/static')   # CSS は 00_my_app の static を共有して使う
app.config['SECRET_KEY'] = 'dev-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///answer07.sqlite'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
CSRFProtect(app)   # すべての POST に CSRF 対策をかける。テンプレートで {{ csrf_token() }} も使えるようになる

login_manager = LoginManager(app)
login_manager.login_view = 'login'   # 未ログインで @login_required のページを開くと、login へ移動する


class News(db.Model):
    id   = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(10), nullable=False)
    text = db.Column(db.String(200), nullable=False)


# 練習1：User モデル
class User(UserMixin, db.Model):
    id       = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), nullable=False, unique=True)
    password = db.Column(db.String(256), nullable=False)   # ハッシュにしたパスワード

    def set_password(self, raw):
        self.password = generate_password_hash(raw)

    def check_password(self, raw):
        return check_password_hash(self.password, raw)


@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, int(user_id))   # 練習2：Cookie の中の id から、ユーザーを取り出す


class NewsForm(FlaskForm):
    date = StringField('日付（例：2026-10-01）', validators=[DataRequired(), Length(min=10, max=10)])
    text = StringField('内容', validators=[DataRequired(), Length(max=200)])


class LoginForm(FlaskForm):
    username = StringField('ユーザー名', validators=[DataRequired()])
    password = PasswordField('パスワード', validators=[DataRequired()])


with app.app_context():
    db.create_all()
    if not User.query.filter_by(username='admin').first():   # 練習1：無いときだけ作る
        admin = User(username='admin')
        admin.set_password('admin1234')
        db.session.add(admin)
        db.session.commit()


@app.route('/news')
def news_list():
    items = News.query.order_by(News.date.desc(), News.id.desc()).all()
    return render_template('news.html', items=items)


# 練習3：追加・編集・削除に、@login_required を付ける（@app.route の下に書く）
@app.route('/news/new', methods=['GET', 'POST'])
@login_required
def news_new():
    form = NewsForm()
    if form.validate_on_submit():
        db.session.add(News(date=form.date.data, text=form.text.data))
        db.session.commit()
        flash('お知らせを追加しました。')
        return redirect(url_for('news_list'))
    return render_template('news_form.html', form=form)


@app.route('/news/<int:news_id>/edit', methods=['GET', 'POST'])
@login_required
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
@login_required
def news_delete(news_id):
    item = db.session.get(News, news_id) or abort(404)
    db.session.delete(item)
    db.session.commit()
    flash('お知らせを削除しました。')
    return redirect(url_for('news_list'))


def is_safe_next(target):
    """練習5：移動先が、このサイト内のパスのときだけ許可する（外部のサイトへ飛ばされないように）"""
    if not target:
        return False
    if not target.startswith('/') or target.startswith('//') or '\\' in target:   # ブラウザは、\ を / として扱うので、\ も許さない
        return False
    return not urlparse(target).netloc


# 練習2：ログイン
@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(username=form.username.data).first()
        if user and user.check_password(form.password.data):
            login_user(user)
            flash('ログインしました。')
            next_url = request.args.get('next')   # @login_required で飛ばされたときの、もとのURL
            return redirect(next_url if is_safe_next(next_url) else url_for('news_list'))
        flash('ユーザー名またはパスワードが正しくありません。')   # どちらが違うのかは、教えない
    return render_template('login.html', form=form)


# 練習2：ログアウト
@app.route('/logout')
@login_required
def logout():
    logout_user()
    flash('ログアウトしました。')
    return redirect(url_for('news_list'))


if __name__ == '__main__':
    app.run(debug=True)
