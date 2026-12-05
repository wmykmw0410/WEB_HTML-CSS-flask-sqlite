"""問題1の解答"""
from werkzeug.security import check_password_hash, generate_password_hash


def hash_password(raw):
    return generate_password_hash(raw)


def verify_password(hashed, raw):
    return check_password_hash(hashed, raw)


if __name__ == '__main__':
    hashed = hash_password('secret123')
    print(hashed != 'secret123', verify_password(hashed, 'secret123'), verify_password(hashed, 'wrong'))
