"""問題4：Flask-WTF で、ログインフォーム LoginForm を書く。
  username：必須（DataRequired）。最大50文字（Length）
  password：パスワード欄（PasswordField）。必須。8文字以上（Length(min=8)）
確認：python solution.py（下のコードが、フォームのチェックを試す。True / False の並びが、コメントと同じなら成功）"""
from flask import Flask
from flask_wtf import FlaskForm
from wtforms import PasswordField, StringField
from wtforms.validators import DataRequired, Length


class LoginForm(FlaskForm):
    username = StringField('ユーザー名')
    password = PasswordField('パスワード')


if __name__ == '__main__':
    app = Flask(__name__)
    app.config.update(SECRET_KEY='x', WTF_CSRF_ENABLED=False)   # ここでは、CSRF は無効にして、チェックだけを試す
    for data in [{'username': 'taro', 'password': 'password1'},   # True
                 {'username': '', 'password': 'password1'},        # False（ユーザー名が空）
                 {'username': 'taro', 'password': 'short'}]:       # False（8文字未満）
        with app.test_request_context(method='POST', data=data):
            print(LoginForm().validate())
