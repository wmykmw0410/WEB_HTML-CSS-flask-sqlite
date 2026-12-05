"""パスワードのハッシュ化。実行すると、ハッシュと、確認の結果を表示する"""
from werkzeug.security import check_password_hash, generate_password_hash

hashed = generate_password_hash('admin1234')
print('ハッシュ：', hashed)
print('同じパスワード：', check_password_hash(hashed, 'admin1234'))   # True
print('違うパスワード：', check_password_hash(hashed, 'wrong'))        # False

# 同じパスワードでも、毎回違うハッシュになる（ランダムな「塩」が混ざるため）
print('もう一度作ると：', generate_password_hash('admin1234') != hashed)   # True
