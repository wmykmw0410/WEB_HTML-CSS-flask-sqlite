"""デコレータの正体：関数を受け取って、関数を返す関数（Flask は使わない）"""


def shout(func):
    def wrapper():
        return func().upper() + '!'
    return wrapper


@shout
def greet():
    return 'hello'


# 上の @shout は、次の1行と同じ意味
def greet2():
    return 'hello'


greet2 = shout(greet2)

print(greet())    # HELLO!
print(greet2())   # HELLO!
