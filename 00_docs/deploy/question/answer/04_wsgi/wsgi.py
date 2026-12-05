"""Gunicorn が読み込む入口。gunicorn wsgi:app で起動する"""
from app import create_app

app = create_app()
