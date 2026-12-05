"""deploy の練習問題。設定が、すべてコードに書かれている。公開できる形に直す（README の「9. 練習問題」）"""
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# 練習1：SECRET_KEY は、環境変数から読む（無ければ、RuntimeError で起動を止める）
app.config['SECRET_KEY'] = 'dev-secret-key'

# 練習2：DATABASE_URL があれば使う（postgres:// で始まるときは、postgresql:// に直す）。無ければ SQLite
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///challenge09.sqlite'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class News(db.Model):
    id   = db.Column(db.Integer, primary_key=True)
    text = db.Column(db.String(200), nullable=False)


with app.app_context():
    db.create_all()


@app.route('/')
def index():
    return f'お知らせ：{News.query.count()}件'


# 練習3：このファイルを、create_app() を持つ形に直して、wsgi.py から読み込む


if __name__ == '__main__':
    # 練習1：debug は、環境変数 FLASK_DEBUG が 1 のときだけ有効にする
    app.run(debug=True)
