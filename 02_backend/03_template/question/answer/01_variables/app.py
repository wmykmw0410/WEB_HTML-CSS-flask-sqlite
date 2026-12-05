"""問題1の解答"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('index.html', name='山田 太郎', age=25)


if __name__ == '__main__':
    app.run(debug=True)
