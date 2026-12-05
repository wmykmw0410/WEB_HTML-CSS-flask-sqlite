"""画面と結びつける。/news を開き、追加・削除を試す（データは instance/ex02.sqlite に保存され、再起動しても残る）"""
from flask import Flask, abort, flash, redirect, render_template, url_for
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import FlaskForm
from flask_wtf.csrf import CSRFProtect
from wtforms import StringField
from wtforms.validators import DataRequired, Length

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///ex02.sqlite'   # instance フォルダに作られる
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
CSRFProtect(app)   # すべての POST に CSRF 対策をかける。テンプレートで {{ csrf_token() }} も使えるようになる


class News(db.Model):
    id   = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(10), nullable=False)
    text = db.Column(db.String(200), nullable=False)


class NewsForm(FlaskForm):
    date = StringField('日付（2026-10-01）', validators=[DataRequired(), Length(min=10, max=10)])
    text = StringField('内容', validators=[DataRequired(), Length(max=200)])


with app.app_context():
    db.create_all()


@app.route('/news')
def news_list():
    items = News.query.order_by(News.date.desc(), News.id.desc()).all()
    return render_template('ex02_news.html', items=items)


@app.route('/news/new', methods=['GET', 'POST'])
def news_new():
    form = NewsForm()
    if form.validate_on_submit():
        db.session.add(News(date=form.date.data, text=form.text.data))
        db.session.commit()
        flash('お知らせを追加しました。')
        return redirect(url_for('news_list'))   # 保存したら、一覧へリダイレクト
    return render_template('ex02_form.html', form=form)


@app.route('/news/<int:news_id>/delete', methods=['POST'])   # データを変える操作は POST
def news_delete(news_id):
    item = db.session.get(News, news_id)
    if item is None:
        abort(404)
    db.session.delete(item)
    db.session.commit()
    flash('お知らせを削除しました。')
    return redirect(url_for('news_list'))


if __name__ == '__main__':
    app.run(debug=True)
