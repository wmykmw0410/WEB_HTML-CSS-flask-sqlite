"""問題3：サインアップの入力をチェックする関数 validate_signup(data) を書く。data は、フォームの値の辞書。
問題のある項目だけを、{'項目名': 'メッセージ'} の辞書にして返す（問題が無ければ、空の辞書 {}）。
  name：空（空白だけも含む）ならエラー → 'お名前を入力してください'
  age ：整数でない、または 0〜120 の範囲外ならエラー → '年齢は0〜120の整数で入力してください'
  email：@ を含まなければエラー → 'メールアドレスの形式で入力してください'
例：validate_signup({'name': '', 'age': 'abc', 'email': 'a@b.c'}) → {'name': '…', 'age': '…'}"""


def validate_signup(data):
    return {}


if __name__ == '__main__':
    print(validate_signup({'name': '', 'age': 'abc', 'email': 'a@b.c'}))
    print(validate_signup({'name': '山田', 'age': '25', 'email': 'a@b.c'}))   # {} になれば成功
