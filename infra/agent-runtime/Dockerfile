FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=8080 SYNTAX_DB_PATH=/data/syntax-runtime.sqlite3
WORKDIR /app
COPY runtime.py /app/runtime.py
RUN useradd --system --uid 10001 syntax && mkdir -p /data && chown -R syntax:syntax /app /data
USER syntax
EXPOSE 8080
CMD ["python","/app/runtime.py"]
