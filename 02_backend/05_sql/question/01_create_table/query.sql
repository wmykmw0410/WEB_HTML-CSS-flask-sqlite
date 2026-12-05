-- 準備：cd 02_backend/05_sql/example && sqlite3 practice.db   （practice.db は、空のデータベース。なければ、自動で作られる）
--       .read ../question/01_create_table/query.sql   （答えの SQL を、このファイルに書いてから実行する）
--       .schema memos   （作ったテーブルの定義を、確かめる）
-- 問題1：メモを入れる memos テーブルを作る。列は、次のとおり。
--   id          整数。主キー。追加するたびに、自動で番号を振る
--   title       文字列。空（NULL）を許さない
--   body        文字列。空（NULL）を許す
--   created_at  文字列。空（NULL）を許さない
-- （もう一度、実行できるように、最初の1行で、前に作った memos を消している）

DROP TABLE IF EXISTS memos;

