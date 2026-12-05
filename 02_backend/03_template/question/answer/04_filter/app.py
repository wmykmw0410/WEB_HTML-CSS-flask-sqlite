"""問題4の解答"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('profile.html', code='python', tags=['HTML', 'CSS', 'Python'], nickname=None)


if __name__ == '__main__':
    app.run(debug=True)
