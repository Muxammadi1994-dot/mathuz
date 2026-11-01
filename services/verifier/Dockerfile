FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
COPY requirements.txt .
# optional proxy CA: docker build --secret id=ca,src=/path/to/ca.crt
RUN --mount=type=secret,id=ca,required=false \
  if [ -f /run/secrets/ca ]; then export PIP_CERT=/run/secrets/ca; fi; \
  pip install --no-cache-dir -r requirements.txt
COPY app ./app
RUN useradd -m verifier
USER verifier
EXPOSE 8001
HEALTHCHECK CMD python -c "import urllib.request;urllib.request.urlopen('http://localhost:8001/health')"
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8001"]
