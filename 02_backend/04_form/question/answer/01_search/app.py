"""問題1の解答"""
from flask import Flask, request

app = Flask(__name__)

NAMES = ['Python', 'JavaScript', 'HTML', 'CSS']


@app.route('/search')
def search():
    keyword = request.args.get('q', '').strip().lower()
    return ','.join(n for n in NAMES if keyword in n.lower())   # keyword が空なら、すべて当てはまる


if __name__ == '__main__':
    app.run(debug=True)
