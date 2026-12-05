-- 準備：cd 02_backend/05_sql/example && sqlite3 site.db < create_site.sql
--       sqlite3 site.db
--       .read ../question/12_join_group/query.sql   （答えの SQL を、このファイルに書いてから実行する）
-- 問題12：お問い合わせの件数を、種別のラベル（categories.label）ごとに数えて、label と件数の2つの列を表示する。
-- ヒント：contacts と categories を JOIN して、GROUP BY categories.label

