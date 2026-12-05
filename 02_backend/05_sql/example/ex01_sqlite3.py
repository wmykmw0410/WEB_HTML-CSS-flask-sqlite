"""Python から SQLite を使う（標準ライブラリの sqlite3）。実行すると、メモリ上のデータベースで、追加・取得・更新・削除をする"""
import sqlite3

# ':memory:' は、メモリ上だけの一時的なデータベース（ファイルは作られない）
with sqlite3.connect(':memory:') as conn:   # with：ブロックの終わりで、変更を確定（commit）する
    conn.row_factory = sqlite3.Row          # 取得した行を、列の名前でも取り出せるようにする
    conn.execute('CREATE TABLE news (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, text TEXT NOT NULL)')

    # 追加：値は ? の場所に、タプルで渡す（文字列をつなげて SQL を作らない。理由は README の 8 節）
    conn.execute('INSERT INTO news (date, text) VALUES (?, ?)', ('2026-10-01', 'サイトを更新しました'))
    conn.execute('INSERT INTO news (date, text) VALUES (?, ?)', ('2026-10-05', 'ブログを始めました'))

    # 取得
    for row in conn.execute('SELECT * FROM news ORDER BY date DESC'):
        print(row['id'], row['date'], row['text'])

    # 更新・削除
    conn.execute('UPDATE news SET text = ? WHERE id = ?', ('サイトをリニューアルしました', 1))
    conn.execute('DELETE FROM news WHERE id = ?', (2,))

    print('残り：', conn.execute('SELECT COUNT(*) FROM news').fetchone()[0], '件')
