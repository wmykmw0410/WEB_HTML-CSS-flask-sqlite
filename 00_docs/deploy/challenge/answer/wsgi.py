"""練習3：Gunicorn が読み込む入口。起動：gunicorn wsgi:app"""
from app import create_app

app = create_app()
