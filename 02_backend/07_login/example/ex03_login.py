"""Flask-Login の最小の例。/admin を開くと、ログイン画面に移動する。ログイン：admin / admin1234"""
from flask import Flask, flash, redirect, render_template, url_for
from flask_login import LoginManager, UserMixin, current_user, login_required, login_user, logout_user
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import FlaskForm
from werkzeug.security import check_password_hash, generate_password_hash
from wtforms import PasswordField, StringField
from wtforms.validators import DataRequired

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite://'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

login_manager = LoginManager(app)
login_manager.login_view = 'login'   # 未ログインで @login_required のページを開くと、ここへ移動する


class User(UserMixin, db.Model):
    id       = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), nullable=False, unique=True)
    password = db.Column(db.String(256), nullable=False)   # ハッシュにしたパスワード


class LoginForm(FlaskForm):
    username = StringField('ユーザー名', validators=[DataRequired()])
    password = PasswordField('パスワード', validators=[DataRequired()])


@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, int(user_id))   # Cookie の中の id から、ユーザーを取り出す


with app.app_context():
    db.create_all()
    db.session.add(User(username='admin', password=generate_password_hash('admin1234')))
    db.session.commit()


@app.route('/')
def index():
    return render_template('ex03_index.html')


@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(username=form.username.data).first()
        if user and check_password_hash(user.password, form.password.data):
            login_user(user)   # セッションに、ログイン済みの印を入れる
            return redirect(url_for('admin'))
        flash('ユーザー名またはパスワードが正しくありません。')   # どちらが違うのかは、教えない
    return render_template('ex03_login.html', form=form)


@app.route('/admin')
@login_required   # ログインしていないと、login へ移動する
def admin():
    return f'管理画面です。ようこそ、{current_user.username} さん <a href="{url_for("logout")}">ログアウト</a>'


@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('index'))


if __name__ == '__main__':
    app.run(debug=True)
