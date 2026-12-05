"""問題4の解答"""


def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper


@count_calls
def hello():
    return 'hello'


if __name__ == '__main__':
    hello()
    hello()
    print(hello.calls)   # 2
