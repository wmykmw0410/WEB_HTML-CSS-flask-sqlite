"""GET と POST。/ を開いて、2つのフォームを試す。送られた値は、アドレス欄と、Network タブで見比べる"""
from flask import Flask, render_template, request

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('ex01_forms.html')


@app.route('/search')   # GET：値は URL の ? のあと（request.args）
def search():
    return f'検索：{request.args.get("q", "")}'


@app.route('/greet', methods=['POST'])   # POST：値は本体（request.form）。URL には出ない
def greet():
    return f'{request.form.get("name", "")} さん、こんにちは'


if __name__ == '__main__':
    app.run(debug=True)
