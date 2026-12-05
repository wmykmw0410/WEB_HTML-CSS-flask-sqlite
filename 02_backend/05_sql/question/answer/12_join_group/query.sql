-- 解答
SELECT categories.label, COUNT(*) FROM contacts JOIN categories ON contacts.category = categories.code GROUP BY categories.label;
