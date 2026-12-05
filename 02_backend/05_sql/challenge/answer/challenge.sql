-- 05_sql の練習問題の解答

-- 練習1：新しい順は、ORDER BY ... DESC
SELECT title, date FROM works ORDER BY date DESC;

-- 練習2：LIKE '%Python%' は、「Python を含む」
SELECT title FROM works WHERE tags LIKE '%Python%';

-- 練習3
SELECT COUNT(*) FROM contacts WHERE is_read = 0;

-- 練習4
INSERT INTO news (date, text) VALUES ('2026-10-10', 'プロフィールを更新しました');

-- 練習5：WHERE を忘れると、すべての行が更新される
UPDATE works SET description = '手持ちの本をCSVで管理するツール。' WHERE title = '蔵書管理ツール';

-- 練習6：contacts.category と categories.code が同じ行を、つなげる
SELECT contacts.name, categories.label
FROM contacts
JOIN categories ON contacts.category = categories.code;
