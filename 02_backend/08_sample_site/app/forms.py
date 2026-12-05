from flask_wtf import FlaskForm
from wtforms import DateField, PasswordField, SelectField, StringField, SubmitField, TextAreaField
from wtforms.validators import DataRequired, Email, Length, Regexp

CONTACT_CHOICES = [('work', 'お仕事のご相談'), ('feedback', '作品へのご感想'), ('other', 'その他')]


class LoginForm(FlaskForm):
    username = StringField('ユーザー名', validators=[DataRequired(message='ユーザー名を入力してください'), Length(max=50)])
    password = PasswordField('パスワード', validators=[DataRequired(message='パスワードを入力してください')])


class ContactForm(FlaskForm):
    """お問い合わせ（13_homepage の contact.html と同じ項目）"""
    name     = StringField('お名前', validators=[DataRequired(message='お名前を入力してください'), Length(max=50)])
    email    = StringField('メールアドレス', validators=[DataRequired(message='メールアドレスを入力してください'),
                                                Email(message='メールアドレスの形式で入力してください')])
    category = SelectField('お問い合わせ種別', choices=CONTACT_CHOICES)
    message  = TextAreaField('メッセージ', validators=[DataRequired(message='メッセージを入力してください'),
                                                 Length(min=10, max=1000, message='メッセージは10文字以上1000文字以内で入力してください')])


class WorkForm(FlaskForm):
    title       = StringField('タイトル', validators=[DataRequired(message='タイトルを入力してください'), Length(max=100)])
    date        = StringField('制作年月（例：2026-09）', validators=[DataRequired(), Regexp(r'^\d{4}-(0[1-9]|1[0-2])$', message='2026-09 の形で入力してください')])
    tags        = StringField('タグ（カンマ区切り：HTML/CSS, JavaScript）', validators=[Length(max=200)])
    description = StringField('短い説明（一覧に表示）', validators=[DataRequired(message='短い説明を入力してください'), Length(max=200)])
    detail      = TextAreaField('詳しい説明', validators=[Length(max=1000)])
    points      = TextAreaField('工夫した点（1行に1つ）', validators=[Length(max=1000)])


class NewsForm(FlaskForm):
    date = DateField('日付', validators=[DataRequired(message='日付を入力してください')])
    text = StringField('内容', validators=[DataRequired(message='内容を入力してください'), Length(max=200)])


class ActionForm(FlaskForm):
    """削除・既読のボタン用のフォーム（入力欄は無い）。POST には CSRF トークンが必要なので、FlaskForm を使う"""
    submit = SubmitField('送信')
