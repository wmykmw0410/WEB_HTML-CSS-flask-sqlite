"""
08_sample_site：13_homepage（山田 太郎のポートフォリオ）を Flask で動かし、自分で更新できるようにしたサイト

  作品（制作実績）… 管理画面で追加・編集・削除し、API（/api/works）で JavaScript に渡す
  お知らせ         … 管理画面で投稿し、トップページに表示する
  お問い合わせ     … フォームから受け取って DB に保存し、管理画面で確認する

実行:
    cd app
    pip install -r requirements.txt
    python seed.py      # 初回だけ：管理者（admin / admin1234）・作品・お知らせを入れる
    python app.py       # http://127.0.0.1:5090
"""
import os

from flask import Flask, jsonify, render_template, request
from flask_login import LoginManager
from flask_wtf.csrf import CSRFError, CSRFProtect

from models import User, db

base_dir = os.path.dirname(os.path.abspath(__file__))


def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__)

    instance_dir = os.path.join(base_dir, 'instance')
    os.makedirs(instance_dir, exist_ok=True)   # SQLite はフォルダを自動では作らない

    # 設定は環境変数から読む。公開するときは、SECRET_KEY と DATABASE_URL を必ず設定する
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 'sqlite:///' + os.path.join(instance_dir, 'site.sqlite'))
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SESSION_COOKIE_HTTPONLY'] = True
    app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
    if config:
        app.config.update(config)

    db.init_app(app)
    CSRFProtect(app)   # フォームにも、API の POST・PUT・DELETE にも CSRF 対策をかける（JS は X-CSRFToken ヘッダーで送る）

    login_manager = LoginManager(app)
    login_manager.login_view = 'auth.login'
    login_manager.login_message = 'ログインしてください。'

    @login_manager.user_loader
    def load_user(user_id: str):
        return db.session.get(User, int(user_id))

    from views.admin import admin_bp
    from views.api import api_bp
    from views.auth import auth_bp
    from views.main import main_bp
    for bp in (main_bp, auth_bp, admin_bp, api_bp):
        app.register_blueprint(bp)

    @app.template_filter('jpdate')
    def jpdate(d):
        """2026-10-01 を「2026年10月1日」にする"""
        return f'{d.year}年{d.month}月{d.day}日'

    @app.errorhandler(404)
    def not_found(e):
        if request.path.startswith('/api/'):
            return jsonify(error='見つかりません'), 404
        return render_template('error.html', code=404, message='ページが見つかりません'), 404

    @app.errorhandler(CSRFError)
    def csrf_error(e):
        if request.path.startswith('/api/'):
            return jsonify(error='CSRFトークンが正しくありません'), 400
        return render_template('error.html', code=400, message='送信の有効期限が切れました。もう一度お試しください'), 400

    with app.app_context():
        db.create_all()   # テーブルが無ければ作る

    return app


app = create_app()

if __name__ == '__main__':
    app.run(debug=os.environ.get('FLASK_DEBUG') == '1', port=5090)
