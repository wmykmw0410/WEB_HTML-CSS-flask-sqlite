"""管理画面。ログインした管理者だけが、作品・お知らせ・お問い合わせを扱える"""
from flask import Blueprint, Response, abort, flash, redirect, render_template, request, url_for
from flask_login import login_required

from forms import ActionForm, NewsForm, WorkForm
from models import Contact, News, Work, db

admin_bp = Blueprint('admin', __name__, url_prefix='/admin')


@admin_bp.before_request
@login_required   # この Blueprint の、すべてのページにログインが必要
def require_login() -> None:
    pass


def get_or_404(model, item_id: int):
    item = db.session.get(model, item_id)
    if item is None:
        abort(404)
    return item


@admin_bp.route('/')
def index() -> str:
    return render_template('admin/index.html',
                           work_count=Work.query.count(), news_count=News.query.count(),
                           contact_count=Contact.query.count(), unread=Contact.query.filter_by(is_read=False).count())


# ---------- 制作実績 ----------
@admin_bp.route('/works')
def works() -> str:
    works = Work.query.order_by(Work.date.desc(), Work.id.desc()).all()
    return render_template('admin/works.html', works=works, action_form=ActionForm())


@admin_bp.route('/works/new', methods=['GET', 'POST'])
def work_new() -> str | Response:
    form = WorkForm()
    if form.validate_on_submit():
        work = Work()
        form.populate_obj(work)   # フォームの値を、同じ名前の列にまとめて入れる
        db.session.add(work)
        db.session.commit()
        flash('作品を追加しました。')
        return redirect(url_for('admin.works'))
    return render_template('admin/work_form.html', form=form, title='作品を追加')


@admin_bp.route('/works/<int:work_id>/edit', methods=['GET', 'POST'])
def work_edit(work_id: int) -> str | Response:
    work = get_or_404(Work, work_id)
    form = WorkForm(obj=work)   # 最初は、今の内容を入れておく
    if form.validate_on_submit():
        form.populate_obj(work)
        db.session.commit()
        flash('作品を更新しました。')
        return redirect(url_for('admin.works'))
    return render_template('admin/work_form.html', form=form, title='作品を編集')


@admin_bp.route('/works/<int:work_id>/delete', methods=['POST'])
def work_delete(work_id: int) -> Response:
    work = get_or_404(Work, work_id)
    if ActionForm().validate_on_submit():
        db.session.delete(work)
        db.session.commit()
        flash('作品を削除しました。')
    return redirect(url_for('admin.works'))


# ---------- お知らせ ----------
@admin_bp.route('/news')
def news() -> str:
    items = News.query.order_by(News.date.desc(), News.id.desc()).all()
    return render_template('admin/news.html', items=items, action_form=ActionForm())


@admin_bp.route('/news/new', methods=['GET', 'POST'])
def news_new() -> str | Response:
    form = NewsForm()
    if form.validate_on_submit():
        item = News()
        form.populate_obj(item)
        db.session.add(item)
        db.session.commit()
        flash('お知らせを追加しました。')
        return redirect(url_for('admin.news'))
    return render_template('admin/news_form.html', form=form, title='お知らせを追加')


@admin_bp.route('/news/<int:news_id>/edit', methods=['GET', 'POST'])
def news_edit(news_id: int) -> str | Response:
    item = get_or_404(News, news_id)
    form = NewsForm(obj=item)
    if form.validate_on_submit():
        form.populate_obj(item)
        db.session.commit()
        flash('お知らせを更新しました。')
        return redirect(url_for('admin.news'))
    return render_template('admin/news_form.html', form=form, title='お知らせを編集')


@admin_bp.route('/news/<int:news_id>/delete', methods=['POST'])
def news_delete(news_id: int) -> Response:
    item = get_or_404(News, news_id)
    if ActionForm().validate_on_submit():
        db.session.delete(item)
        db.session.commit()
        flash('お知らせを削除しました。')
    return redirect(url_for('admin.news'))


# ---------- お問い合わせ ----------
@admin_bp.route('/contacts')
def contacts() -> str:
    items = Contact.query.order_by(Contact.is_read, Contact.created_at.desc()).all()   # 未読を先頭に
    return render_template('admin/contacts.html', items=items, action_form=ActionForm())


@admin_bp.route('/contacts/<int:contact_id>/read', methods=['POST'])
def contact_read(contact_id: int) -> Response:
    item = get_or_404(Contact, contact_id)
    if ActionForm().validate_on_submit():
        item.is_read = not item.is_read
        db.session.commit()
    return redirect(url_for('admin.contacts'))


@admin_bp.route('/contacts/<int:contact_id>/delete', methods=['POST'])
def contact_delete(contact_id: int) -> Response:
    item = get_or_404(Contact, contact_id)
    if ActionForm().validate_on_submit():
        db.session.delete(item)
        db.session.commit()
        flash('お問い合わせを削除しました。')
    return redirect(url_for('admin.contacts'))
