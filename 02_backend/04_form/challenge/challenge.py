"""04_form の練習問題。README の「5. 練習問題」を見ながら、書き足していく"""
from flask import Flask, flash, redirect, render_template, request, url_for
from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField
from wtforms.validators import DataRequired, Email, Length

app = Flask(__name__, static_folder='../../00_my_app/app/static')   # CSS は 00_my_app の static を共有して使う
app.config['SECRET_KEY'] = 'dev-secret-key'


# 練習1・2：手書きのチェック版
@app.route('/contact-manual', methods=['GET', 'POST'])
def contact_manual():
    errors = {}
    values = {}
    if request.method == 'POST':
        # 練習1：request.form から name・email・message を取り出して（前後の空白は strip）、
        #        values に入れる。チェックに合わない項目は、errors['項目名'] にメッセージを入れる
        #        （名前：必須 ／ メール：@ を含む ／ メッセージ：10文字以上）

        # 練習2：errors が空なら、flash でお礼を出して、同じURLへ redirect する
        pass
    return render_template('contact_manual.html', errors=errors, values=values)


# 練習3：Flask-WTF 版。ContactForm を作って、同じチェックを validators で書く
@app.route('/contact', methods=['GET', 'POST'])
def contact():
    return 'ContactForm を作って、form.validate_on_submit() で処理しましょう'


if __name__ == '__main__':
    app.run(debug=True)
