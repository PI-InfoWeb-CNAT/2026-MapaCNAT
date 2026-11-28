#!/bin/bash
set -e

if [ -f "/opt/venv/bin/activate" ]; then
  source /opt/venv/bin/activate
elif [ -f "/app/venv/bin/activate" ]; then
  source /app/venv/bin/activate
elif [ -f "/app/.venv/bin/activate" ]; then
  source /app/.venv/bin/activate
fi

python manage.py collectstatic --noinput
python manage.py migrate --noinput
gunicorn mapa_cnat.wsgi:application --bind 0.0.0.0:${PORT:-8000}