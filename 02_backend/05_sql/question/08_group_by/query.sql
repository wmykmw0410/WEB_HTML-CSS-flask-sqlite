-- 準備：cd 02_backend/05_sql/example && sqlite3 site.db < create_site.sql
--       sqlite3 site.db
--       .read ../question/08_group_by/query.sql   （答えの SQL を、このファイルに書いてから実行する）
-- 問題8：お問い合わせ（contacts）の件数を、種別（category）ごとに数えて、category と件数の2つの列を表示する。
-- ヒント：GROUP BY category。件数は COUNT(*)。category の順に並べる（ORDER BY category）

