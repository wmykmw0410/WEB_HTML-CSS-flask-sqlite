"""問題2の解答"""


def fix_db_url(url):
    if url.startswith('postgres://'):
        return url.replace('postgres://', 'postgresql://', 1)
    return url


if __name__ == '__main__':
    print(fix_db_url('postgres://u:pw@host/db'))
