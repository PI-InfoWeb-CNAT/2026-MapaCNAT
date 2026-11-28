#!/bin/bash
python manage.py collectstatic --noinput
python manage.py migrate --noinput
gunicorn mapa_cnat.wsgi:application --bind 0.0.0.0:$PORT