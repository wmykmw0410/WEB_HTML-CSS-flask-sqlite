"""問題1：パスワードのハッシュ化の関数を2つ書く。
  hash_password(raw)           … ハッシュにした文字列を返す
  verify_password(hashed, raw) … raw が、hashed の元のパスワードなら True、違えば False
ヒント：werkzeug.security の generate_password_hash と check_password_hash"""
from werkzeug.security import check_password_hash, generate_password_hash


def hash_password(raw):
    return raw


def verify_password(hashed, raw):
    return hashed == raw


if __name__ == '__main__':
    hashed = hash_password('secret123')
    print(hashed != 'secret123', verify_password(hashed, 'secret123'), verify_password(hashed, 'wrong'))   # True True False
