# ==========================================
# STAGE 1: Builder (Abhängigkeiten kompilieren)
# ==========================================
FROM python:3.12-slim AS builder

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# System-Abhängigkeiten nur für das Kompilieren von Python-Wheels installieren
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    default-libmysqlclient-dev \
    pkg-config \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
# WICHTIG: Ohne --no-deps, damit auch Unter-Abhängigkeiten (asgiref, sqlparse, cffi) gebaut werden!
RUN pip wheel --no-cache-dir --wheel-dir /app/wheels -r requirements.txt


# ==========================================
# STAGE 2: Final Runtime (Minimal, Patched & Non-Root)
# ==========================================
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PATH="/home/appuser/.local/bin:$PATH"

# OS-Sicherheitsupdates einspielen & dedizierten Non-Root-User anlegen
RUN apt-get update && apt-get upgrade -y --no-install-recommends \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system appgroup \
    && useradd --system --gid appgroup --create-home appuser

WORKDIR /app

# 2. Vorkompilierte Wheels aus Stage 1 kopieren und installieren (ohne gcc!)
COPY --from=builder /app/wheels /wheels
COPY --from=builder /app/requirements.txt .
RUN pip install --no-cache-dir --no-index --find-links=/wheels -r requirements.txt \
    && rm -rf /wheels

# 3. Anwendungscode kopieren und Besitzrechte an appuser übergeben
COPY --chown=appuser:appgroup . .
RUN sed -i 's/\r$//' /app/entrypoint.sh && chmod +x /app/entrypoint.sh

# 4. Auf den unprivilegierten Benutzer wechseln
USER appuser

EXPOSE 8000

# 5. Produktions-WSGI-Server (Gunicorn) starten
ENTRYPOINT ["/app/entrypoint.sh"]
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "3", "config.wsgi:application"]