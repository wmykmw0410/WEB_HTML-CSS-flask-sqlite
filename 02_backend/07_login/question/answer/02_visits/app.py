"""問題2の解答"""
from flask import Flask, session

app = Flask(__name__)
app.config['SECRET_KEY'] = 'dev-secret-key'


@app.route('/visit')
def visit():
    session['visits'] = session.get('visits', 0) + 1
    return f'{session["visits"]}回目'


@app.route('/reset')
def reset():
    session['visits'] = 0
    return 'リセットしました'


if __name__ == '__main__':
    app.run(debug=True)
