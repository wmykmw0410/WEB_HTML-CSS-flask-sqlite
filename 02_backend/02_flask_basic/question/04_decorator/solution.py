"""問題4：関数が何回呼ばれたかを数えるデコレータ count_calls を書く。
    @count_calls
    def hello():
        return 'hello'
    hello(); hello()
    hello.calls   → 2
ヒント：デコレータは、関数を受け取って、関数を返す関数。内側の関数（wrapper）で、回数を増やしてから、もとの関数を呼ぶ。
        wrapper.calls = 0 のように、関数にも属性を付けられる。引数があっても動くように、*args・**kwargs を使う"""


def count_calls(func):
    return func


@count_calls
def hello():
    return 'hello'


if __name__ == '__main__':
    hello()
    hello()
    print(hello.calls)   # 2 になれば成功
