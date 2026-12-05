"""問題3の解答"""
import re


def mask_url(url):
    return re.sub(r'(://[^:/@]+):[^@/]*@', r'\1:***@', url)


if __name__ == '__main__':
    print(mask_url('postgresql://user:secret@host:5432/db'))
    print(mask_url('sqlite:///site.sqlite'))
