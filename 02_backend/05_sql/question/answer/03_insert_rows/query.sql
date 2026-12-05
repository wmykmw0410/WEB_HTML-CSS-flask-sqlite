-- 解答
DROP TABLE IF EXISTS tags;
CREATE TABLE tags (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    name  TEXT NOT NULL UNIQUE,
    color TEXT NOT NULL DEFAULT '#888888'
);

INSERT INTO tags (name, color) VALUES
    ('Python', '#3776ab'),
    ('JavaScript', '#f7df1e');
INSERT INTO tags (name) VALUES ('HTML/CSS');
