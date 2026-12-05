"""問題4の解答"""
from flask import Flask
from flask_wtf import FlaskForm
from wtforms import PasswordField, StringField
from wtforms.validators import DataRequired, Length


class LoginForm(FlaskForm):
    username = StringField('ユーザー名', validators=[DataRequired(), Length(max=50)])
    password = PasswordField('パスワード', validators=[DataRequired(), Length(min=8)])


if __name__ == '__main__':
    app = Flask(__name__)
    app.config.update(SECRET_KEY='x', WTF_CSRF_ENABLED=False)
    for data in [{'username': 'taro', 'password': 'password1'},   # True
                 {'username': '', 'password': 'password1'},        # False
                 {'username': 'taro', 'password': 'short'}]:       # False
        with app.test_request_context(method='POST', data=data):
            print(LoginForm().validate())
