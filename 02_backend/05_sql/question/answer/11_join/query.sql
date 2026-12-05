-- 解答
SELECT contacts.name FROM contacts JOIN categories ON contacts.category = categories.code WHERE categories.label = 'お仕事のご相談';
