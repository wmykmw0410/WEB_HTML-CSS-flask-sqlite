"""問題1の解答"""
import os


def load_config(env):
    secret_key = env.get('SECRET_KEY')
    if not secret_key:
        raise RuntimeError('SECRET_KEY を設定してください')
    return {
        'SECRET_KEY': secret_key,
        'DEBUG': env.get('FLASK_DEBUG') == '1',
        'DATABASE_URL': env.get('DATABASE_URL') or 'sqlite:///site.sqlite',
    }


if __name__ == '__main__':
    print(load_config({'SECRET_KEY': 'abc', 'FLASK_DEBUG': '1'}))
