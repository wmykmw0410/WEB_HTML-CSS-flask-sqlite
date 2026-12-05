"""問題3の解答"""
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
    if request.method == 'POST':
        username = request.form.get('username', '')
        password = request.form.get('password', '')
        if username in USERS and check_password_hash(USERS[username], password):
            login_user(User(username))
            return redirect(url_for('secret'))
        return 'ログインに失敗しました', 401
    return 'ログイン画面'


@app.route('/secret')
@login_required
def secret():
    return 'ここは管理者のページです'


@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('index'))


if __name__ == '__main__':
    app.run(debug=True)
