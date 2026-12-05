"""Python からリクエストを送る。先に ex01_hello.py を動かしておき、別のターミナルで実行する"""
from urllib.request import urlopen

with urlopen('http://127.0.0.1:5000/') as response:
    print('ステータス :', response.status)
    print('Content-Type:', response.headers['Content-Type'])
    print('中身       :', response.read().decode('utf-8'))
