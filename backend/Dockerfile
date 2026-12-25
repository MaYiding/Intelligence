FROM python:3.12-slim
RUN python -m pip install --no-cache-dir uv==0.13.6
WORKDIR /app
COPY backend/pyproject.toml backend/uv.lock ./backend/
COPY backend/mirofish_intel/ ./backend/mirofish_intel/
COPY data/corpus/ ./data/corpus/
COPY LICENSE .
ENV MI_ROOT=/app PYTHONDONTWRITEBYTECODE=1
RUN uv sync --project backend --frozen --no-dev --no-cache
EXPOSE 8600
CMD ["backend/.venv/bin/mirofish-intel", "--host", "0.0.0.0", "--port", "8600"]
