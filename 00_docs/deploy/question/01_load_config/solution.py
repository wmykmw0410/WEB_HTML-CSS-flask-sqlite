"""問題1：環境変数（辞書 env）から、設定を作る関数 load_config(env) を書く。
  SECRET_KEY：env['SECRET_KEY']。無い、または空なら、RuntimeError（'SECRET_KEY を設定してください'）で止める
  DEBUG     ：env['FLASK_DEBUG'] が '1' のときだけ True。それ以外は False
  DATABASE_URL：env にあればそれ。無ければ 'sqlite:///site.sqlite'
戻り値は、{'SECRET_KEY': …, 'DEBUG': …, 'DATABASE_URL': …} の辞書。
ヒント：本番では、os.environ を渡す。テストしやすいように、辞書を引数で受け取る形にしてある"""
import os


def load_config(env):
    return {}


if __name__ == '__main__':
    print(load_config({'SECRET_KEY': 'abc', 'FLASK_DEBUG': '1'}))
