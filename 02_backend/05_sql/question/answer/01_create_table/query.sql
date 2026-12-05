-- 解答
DROP TABLE IF EXISTS memos;

CREATE TABLE memos (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT NOT NULL,
    body       TEXT,
    created_at TEXT NOT NULL
);
