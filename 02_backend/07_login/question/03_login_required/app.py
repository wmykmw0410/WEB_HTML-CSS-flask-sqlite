"""問題3：ログインが必要なページ /secret を作る。
(1) /login（POST）：username と password を確認して、正しければ login_user して /secret へ移動する。違えば「ログインに失敗しました」を 401 で返す
(2) /secret：ログインしている人だけが見られる。「ここは管理者のページです」と表示する。未ログインなら、login へ移動させる
(3) /logout：ログアウトして、/ へ移動する
ヒント：@login_required、login_user(User(username))、logout_user()、check_password_hash(USERS[username], password)"""
from flask import Flask, redirect, request, url_for
from flask_login import LoginManager, UserMixin, current_user, login_required, login_user, logout_user
from werkzeug.security import check_password_hash, generate_password_hash

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'

login_manager = LoginManager(app)
login_manager.login_view = 'login'


class User(UserMixin):
    def __init__(self, username):
        self.id = username


USERS = {'admin': generate_password_hash('pass1234')}   # ユーザー名 → ハッシュにしたパスワード


@login_manager.user_loader
def load_user(user_id):
    return User(user_id) if user_id in USERS else None


@app.route('/')
def index():
    return 'ホーム'


@app.route('/login', methods=['GET', 'POST'])
def login():
    return 'ログイン画面'


@app.route('/secret')
def secret():
    return 'ここは管理者のページです'


@app.route('/logout')
def logout():
    return redirect(url_for('index'))


if __name__ == '__main__':
    app.run(debug=True)
