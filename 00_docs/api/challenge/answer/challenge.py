"""api の練習問題の解答"""
from flask import Flask, jsonify, render_template, request, url_for, redirect, flash
from flask_login import LoginManager, UserMixin, current_user, login_required, login_user, logout_user
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import FlaskForm
from flask_wtf.csrf import CSRFError, CSRFProtect
from werkzeug.security import check_password_hash, generate_password_hash
from wtforms import PasswordField, StringField
from wtforms.validators import DataRequired

app = Flask(__name__, static_folder='../../../../02_backend/00_my_app/app/static')   # CSS は 00_my_app の static を共有して使う
app.config['SECRET_KEY'] = 'dev-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///answer08.sqlite'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
CSRFProtect(app)   # フォームだけでなく、API の POST・PUT・DELETE も、CSRF トークンを確認する（JS は X-CSRFToken ヘッダーで送る）

login_manager = LoginManager(app)
login_manager.login_view = 'login'


class News(db.Model):
    id   = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(10), nullable=False)
    text = db.Column(db.String(200), nullable=False)

    def to_dict(self):
        return {'id': self.id, 'date': self.date, 'text': self.text}   # API で返す形


class User(UserMixin, db.Model):
    id       = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), nullable=False, unique=True)
    password = db.Column(db.String(256), nullable=False)


@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, int(user_id))


class LoginForm(FlaskForm):
    username = StringField('ユーザー名', validators=[DataRequired()])
    password = PasswordField('パスワード', validators=[DataRequired()])


with app.app_context():
    db.create_all()
    if not User.query.filter_by(username='admin').first():
        db.session.add(User(username='admin', password=generate_password_hash('admin1234')))
        db.session.commit()


@app.errorhandler(CSRFError)
def csrf_error(e):
    return jsonify(error='CSRFトークンが正しくありません'), 400


@app.route('/news-js')
def news_js():
    return render_template('news_js.html')


@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(username=form.username.data).first()
        if user and check_password_hash(user.password, form.password.data):
            login_user(user)
            return redirect(url_for('news_js'))
        flash('ユーザー名またはパスワードが正しくありません。')
    return render_template('login.html', form=form)


@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('news_js'))


# 練習1：一覧（誰でも見られる）
@app.get('/api/news')
def list_news():
    items = News.query.order_by(News.date.desc(), News.id.desc()).all()
    return jsonify([n.to_dict() for n in items])


# 練習2：追加（ログインが必要）
@app.post('/api/news')
def create_news():
    if not current_user.is_authenticated:
        return jsonify(error='ログインが必要です'), 401
    data = request.get_json(silent=True)   # JSON でないときは None
    if not isinstance(data, dict):
        return jsonify(error='JSON を送ってください'), 400
    date, text = data.get('date'), data.get('text')
    if not isinstance(date, str) or len(date) != 10:
        return jsonify(error='date は、2026-10-01 の形で入力してください'), 400
    if not isinstance(text, str) or not text.strip() or len(text) > 200:
        return jsonify(error='text は、1〜200文字で入力してください'), 400
    item = News(date=date, text=text.strip())
    db.session.add(item)
    db.session.commit()
    return jsonify(item.to_dict()), 201   # 201 Created


# 練習3：削除（ログインが必要）
@app.delete('/api/news/<int:news_id>')
def delete_news(news_id):
    if not current_user.is_authenticated:
        return jsonify(error='ログインが必要です'), 401
    item = db.session.get(News, news_id)
    if item is None:
        return jsonify(error='お知らせが見つかりません'), 404
    db.session.delete(item)
    db.session.commit()
    return '', 204   # 204 No Content


if __name__ == '__main__':
    app.run(debug=True)
