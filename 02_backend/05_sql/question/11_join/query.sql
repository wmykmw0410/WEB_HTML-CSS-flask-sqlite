-- 準備：cd 02_backend/05_sql/example && sqlite3 site.db < create_site.sql
--       sqlite3 site.db
--       .read ../question/11_join/query.sql   （答えの SQL を、このファイルに書いてから実行する）
-- 問題11：お問い合わせ（contacts）のうち、種別のラベル（categories.label）が「お仕事のご相談」のものの、名前（contacts.name）を表示する。
-- ヒント：contacts.category = categories.code で JOIN して、WHERE categories.label = …


