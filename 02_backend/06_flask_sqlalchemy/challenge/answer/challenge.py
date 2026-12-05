"""06_flask_sqlalchemy の練習問題の解答"""
from flask import Flask, abort, flash, redirect, render_template, url_for
from flask_sqlalchemy import SQLAlchemy
from flask_wtf import FlaskForm
from flask_wtf.csrf import CSRFProtect
from wtforms import StringField
from wtforms.validators import DataRequired, Length

app = Flask(__name__, static_folder='../../../00_my_app/app/static')   # CSS は 00_my_app の static を共有して使う
app.config['SECRET_KEY'] = 'dev-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///answer06.sqlite'   # instance フォルダに作られる
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
CSRFProtect(app)   # すべての POST に CSRF 対策をかける。テンプレートで {{ csrf_token() }} も使えるようになる


# 練習1：News モデル
class News(db.Model):
    id   = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.String(10), nullable=False)
    text = db.Column(db.String(200), nullable=False)


class NewsForm(FlaskForm):
    date = StringField('日付（例：2026-10-01）', validators=[DataRequired(), Length(min=10, max=10)])
    text = StringField('内容', validators=[DataRequired(), Length(max=200)])


with app.app_context():
    db.create_all()   # 練習1：テーブルを作る


# 練習2：一覧（日付の新しい順。同じ日付なら、あとから追加したものを先に）
@app.route('/news')
def news_list():
    items = News.query.order_by(News.date.desc(), News.id.desc()).all()
    return render_template('news.html', items=items)


# 練習3：追加
@app.route('/news/new', methods=['GET', 'POST'])
def news_new():
    form = NewsForm()
    if form.validate_on_submit():
        db.session.add(News(date=form.date.data, text=form.text.data))
        db.session.commit()
        flash('お知らせを追加しました。')
        return redirect(url_for('news_list'))   # 保存したら、一覧へ（再読み込みしても二重に追加されない）
    return render_template('news_form.html', form=form)


# 練習4：削除（データを変える操作なので POST のみ）
@app.route('/news/<int:news_id>/delete', methods=['POST'])
def news_delete(news_id):
    item = db.session.get(News, news_id)
    if item is None:
        abort(404)
    db.session.delete(item)
    db.session.commit()
    flash('お知らせを削除しました。')
    return redirect(url_for('news_list'))


# 練習5（発展）：編集。obj=item で、今の内容がフォームに入る
@app.route('/news/<int:news_id>/edit', methods=['GET', 'POST'])
def news_edit(news_id):
    item = db.session.get(News, news_id)
    if item is None:
        abort(404)
    form = NewsForm(obj=item)
    if form.validate_on_submit():
        form.populate_obj(item)   # フォームの値を、同じ名前の属性にまとめて入れる
        db.session.commit()
        flash('お知らせを更新しました。')
        return redirect(url_for('news_list'))
    return render_template('news_form.html', form=form)


if __name__ == '__main__':
    app.run(debug=True)
