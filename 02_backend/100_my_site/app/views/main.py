from flask import Blueprint, Response, flash, redirect, render_template, url_for

from forms import ContactForm
from models import Contact, News, db

main_bp = Blueprint('main', __name__)


@main_bp.route('/')
def index() -> str:
    news = News.query.order_by(News.date.desc(), News.id.desc()).limit(5).all()
    return render_template('index.html', news=news)


@main_bp.route('/about')
def about() -> str:
    return render_template('about.html')


@main_bp.route('/works')
def works() -> str:
    # 作品のカードは、JavaScript が /api/works を fetch して作る（13_homepage と同じ）
    return render_template('works.html')


@main_bp.route('/contact', methods=['GET', 'POST'])
def contact() -> str | Response:
    form = ContactForm()
    if form.validate_on_submit():
        db.session.add(Contact(name=form.name.data, email=form.email.data,
                               category=form.category.data, message=form.message.data))
        db.session.commit()
        flash(f'{form.name.data}さん、お問い合わせありがとうございました。')
        return redirect(url_for('main.contact'))   # 送信後は redirect で戻す（再読み込みしても二重送信されない）
    return render_template('contact.html', form=form)
