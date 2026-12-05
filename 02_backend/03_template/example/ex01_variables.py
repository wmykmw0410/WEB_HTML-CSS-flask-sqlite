"""テンプレートに値を渡す。http://127.0.0.1:5000/ を開く"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def hello():
    work = {'title': 'メモ帳アプリ', 'tags': ['JavaScript', 'Python']}
    # <script> を含む文字も、自動エスケープされて「文字として」表示される
    return render_template('ex01_variables.html', name='山田 太郎', age=25, work=work, danger='<script>alert(1)</script>')


if __name__ == '__main__':
    app.run(debug=True)
