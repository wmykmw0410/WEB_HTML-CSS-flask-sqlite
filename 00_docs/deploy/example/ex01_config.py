"""設定を環境変数から読む。SECRET_KEY が無いと、起動を止める。
実行：export SECRET_KEY="$(python -c 'import secrets; print(secrets.token_hex(32))')" してから python ex01_config.py"""
import os


def load_config() -> dict:
    secret_key = os.environ.get('SECRET_KEY')
    if not secret_key:
        raise RuntimeError('環境変数 SECRET_KEY を設定してください')   # 無いまま、動かさない

    uri = os.environ.get('DATABASE_URL', 'sqlite:///site.sqlite')   # 無ければ SQLite
    if uri.startswith('postgres://'):                                # 古い書き方の URL を直す
        uri = uri.replace('postgres://', 'postgresql://', 1)

    return {
        'SECRET_KEY': secret_key,
        'SQLALCHEMY_DATABASE_URI': uri,
        'DEBUG': os.environ.get('FLASK_DEBUG') == '1',   # 1 のときだけ、デバッグを有効にする
    }


if __name__ == '__main__':
    config = load_config()
    print('SECRET_KEY の長さ：', len(config['SECRET_KEY']), '（値は、画面に出さない）')
    print('データベース：', config['SQLALCHEMY_DATABASE_URI'].split('@')[-1])   # パスワードを含む部分は、出さない
    print('DEBUG：', config['DEBUG'])
