from urllib.parse import urlparse

from flask import Blueprint, Response, flash, redirect, render_template, request, url_for
from flask_login import current_user, login_required, login_user, logout_user

from forms import LoginForm
from models import User

auth_bp = Blueprint('auth', __name__, url_prefix='/auth')


def is_safe_next(target: str | None) -> bool:
    """ログイン後の移動先が、このサイト内のパスのときだけ許可する（他のサイトへ飛ばされないように）"""
    if not target:
        return False
    if not target.startswith('/') or target.startswith('//') or '\\' in target:   # ブラウザは、\ を / として扱うので、\ も許さない
        return False
    return not urlparse(target).netloc


@auth_bp.route('/login', methods=['GET', 'POST'])
def login() -> str | Response:
    if current_user.is_authenticated:
        return redirect(url_for('admin.index'))
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(username=form.username.data).first()
        if user and user.check_password(form.password.data):
            login_user(user)
            flash('ログインしました。')
            next_url = request.args.get('next')
            return redirect(next_url if is_safe_next(next_url) else url_for('admin.index'))
        flash('ユーザー名またはパスワードが正しくありません。')
    return render_template('auth/login.html', form=form)


@auth_bp.route('/logout')
@login_required
def logout() -> Response:
    logout_user()
    flash('ログアウトしました。')
    return redirect(url_for('main.index'))
