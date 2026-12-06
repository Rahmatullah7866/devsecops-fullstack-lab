#!/bin/sh

set -e

echo "Starte Datenbank-Migrationen..."
python manage.py migrate --noinput

echo "Starte Gunicorn Produktions-Server..."
exec "$@"