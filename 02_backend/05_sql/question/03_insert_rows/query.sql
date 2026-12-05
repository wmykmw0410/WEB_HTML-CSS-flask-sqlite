-- 準備：cd 02_backend/05_sql/example && sqlite3 practice.db   （practice.db は、空のデータベース。なければ、自動で作られる）
--       .read ../question/03_insert_rows/query.sql   （答えの SQL を、このファイルに書いてから実行する）
--       .schema tags   （作ったテーブルの定義を、確かめる）
-- 問題3：tags に、次の3行を追加する（1つ目の INSERT は、2行をまとめて追加する）。
--   名前 Python・色 #3776ab
--   名前 JavaScript・色 #f7df1e
--   名前 HTML/CSS（色は、指定しない → 初期値になる）
-- （確かめるときは、SELECT * FROM tags; を実行する）

DROP TABLE IF EXISTS tags;
CREATE TABLE tags (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    name  TEXT NOT NULL UNIQUE,
    color TEXT NOT NULL DEFAULT '#888888'
);

