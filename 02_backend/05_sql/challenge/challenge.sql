-- 05_sql の練習問題。example/create_site.sql で作ったデータベースに対して、SQL を書く
--   準備：cd 02_backend/05_sql/example && sqlite3 site.db < create_site.sql
--   実行：sqlite3 site.db
--        .read ../challenge/challenge.sql
-- 問題ごとの結果が分かるように、.headers on と .mode column を使うと見やすい

-- 練習1：制作実績（works）の、タイトルと制作年月を、制作年月の新しい順に表示する


-- 練習2：タグに Python を含む作品の、タイトルを表示する（ヒント：LIKE '%Python%'）


-- 練習3：未読（is_read が 0）のお問い合わせの、件数を表示する（ヒント：COUNT(*)）


-- 練習4：お知らせ（news）に、日付 2026-10-10・内容「プロフィールを更新しました」を追加する


-- 練習5：蔵書管理ツールの短い説明を「手持ちの本をCSVで管理するツール。」に更新する


-- 練習6：お問い合わせ（contacts）の、名前と、種別のラベル（categories.label）を表示する（ヒント：JOIN）
