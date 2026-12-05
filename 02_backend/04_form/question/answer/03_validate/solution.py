"""問題3の解答"""


def validate_signup(data):
    errors = {}
    if not data.get('name', '').strip():
        errors['name'] = 'お名前を入力してください'
    try:
        age = int(data.get('age', ''))
        if not 0 <= age <= 120:
            raise ValueError
    except ValueError:
        errors['age'] = '年齢は0〜120の整数で入力してください'
    if '@' not in data.get('email', ''):
        errors['email'] = 'メールアドレスの形式で入力してください'
    return errors


if __name__ == '__main__':
    print(validate_signup({'name': '', 'age': 'abc', 'email': 'a@b.c'}))
    print(validate_signup({'name': '山田', 'age': '25', 'email': 'a@b.c'}))
