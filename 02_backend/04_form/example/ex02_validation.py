"""サーバー側の入力チェック・flash・redirect。/contact を開く"""
from flask import Flask, flash, redirect, render_template, request, url_for

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'   # flash は Cookie に預けるので、署名用の秘密の文字列が要る


@app.route('/contact', methods=['GET', 'POST'])
def contact():
    errors = {}
    values = {}
    if request.method == 'POST':
        values = {k: request.form.get(k, '').strip() for k in ('name', 'email', 'message')}
        if not values['name']:
            errors['name'] = 'お名前を入力してください'
        if '@' not in values['email']:
            errors['email'] = 'メールアドレスの形式で入力してください'
        if len(values['message']) < 10:
            errors['message'] = 'メッセージは10文字以上で入力してください'

        if not errors:
            flash(f'{values["name"]}さん、お問い合わせありがとうございました。')
            return redirect(url_for('contact'))   # 送信後は redirect（再読み込みしても二重送信されない）
    return render_template('ex02_contact.html', errors=errors, values=values)


if __name__ == '__main__':
    app.run(debug=True)
