"""04_form の練習問題の解答"""
from flask import Flask, flash, redirect, render_template, request, url_for
from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField
from wtforms.validators import DataRequired, Email, Length

app = Flask(__name__, static_folder='../../../00_my_app/app/static')   # CSS は 00_my_app の static を共有して使う
app.config['SECRET_KEY'] = 'dev-secret-key'


# 練習1・2：手書きのチェック版
@app.route('/contact-manual', methods=['GET', 'POST'])
def contact_manual():
    errors = {}
    values = {}
    if request.method == 'POST':
        values = {key: request.form.get(key, '').strip() for key in ('name', 'email', 'message')}
        if not values['name']:
            errors['name'] = 'お名前を入力してください'
        if '@' not in values['email']:
            errors['email'] = 'メールアドレスの形式で入力してください'
        if len(values['message']) < 10:
            errors['message'] = 'メッセージは10文字以上で入力してください'

        if not errors:
            flash(f'{values["name"]}さん、お問い合わせありがとうございました。')
            return redirect(url_for('contact_manual'))   # 再読み込みしても二重送信されない
    return render_template('contact_manual.html', errors=errors, values=values)


# 練習3：Flask-WTF 版
class ContactForm(FlaskForm):
    name    = StringField('お名前（必須）', validators=[DataRequired(message='お名前を入力してください')])
    email   = StringField('メールアドレス（必須）', validators=[DataRequired(message='メールアドレスを入力してください'),
                                                   Email(message='メールアドレスの形式で入力してください')])
    message = TextAreaField('メッセージ（必須・10文字以上）', validators=[Length(min=10, message='メッセージは10文字以上で入力してください')])


@app.route('/contact', methods=['GET', 'POST'])
def contact():
    form = ContactForm()
    if form.validate_on_submit():   # CSRF トークンも、ここで確認される
        flash(f'{form.name.data}さん、お問い合わせありがとうございました。')
        return redirect(url_for('contact'))
    return render_template('contact_wtf.html', form=form)


if __name__ == '__main__':
    app.run(debug=True)
