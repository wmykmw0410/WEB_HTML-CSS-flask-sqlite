-- 準備：cd 02_backend/05_sql/example && sqlite3 practice.db   （practice.db は、空のデータベース。なければ、自動で作られる）
--       .read ../question/02_create_tags/query.sql   （答えの SQL を、このファイルに書いてから実行する）
--       .schema tags   （作ったテーブルの定義を、確かめる）
-- 問題2：メモに付けるタグを入れる tags テーブルを作る。列は、次のとおり。
--   id     整数。主キー。自動で番号を振る
--   name   文字列。空を許さない。同じ名前を、2回入れられない（UNIQUE）
--   color  文字列。空を許さない。指定しなかったときは '#888888'（DEFAULT）

DROP TABLE IF EXISTS tags;

