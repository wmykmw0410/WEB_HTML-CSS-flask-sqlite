"""Flask-WTF：フォームをクラスで書く。CSRF トークンも自動。/contact を開く"""
from flask import Flask, flash, redirect, render_template, url_for
from flask_wtf import FlaskForm
from wtforms import StringField, TextAreaField
from wtforms.validators import DataRequired, Email, Length

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'   # CSRF トークンの署名にも使う


class ContactForm(FlaskForm):
    name    = StringField('お名前', validators=[DataRequired(message='お名前を入力してください')])
    email   = StringField('メールアドレス', validators=[DataRequired(message='メールアドレスを入力してください'),
                                                Email(message='メールアドレスの形式で入力してください')])
    message = TextAreaField('メッセージ', validators=[Length(min=10, message='10文字以上で入力してください')])


@app.route('/contact', methods=['GET', 'POST'])
def contact():
    form = ContactForm()
    if form.validate_on_submit():   # POST で、すべてのチェックに通ったときだけ True（CSRF トークンも確認される）
        flash(f'{form.name.data}さん、お問い合わせありがとうございました。')
        return redirect(url_for('contact'))
    return render_template('ex03_contact.html', form=form)


if __name__ == '__main__':
    app.run(debug=True)
