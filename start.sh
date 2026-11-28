#!/bin/bash
uv run python manage.py collectstatic --noinput
uv run python manage.py migrate --noinput
uv run gunicorn mapa_cnat.wsgi:application --bind 0.0.0.0:$PORT