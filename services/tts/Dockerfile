# CPU image: Piper (fast, realtime on CPU) + MMS (Uzbek). For voice cloning use Dockerfile.gpu.
FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 TTS_DATA_DIR=/data
RUN apt-get update && apt-get install -y --no-install-recommends libsndfile1 && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt \
 && pip install --no-cache-dir piper-tts==1.3.0 transformers==4.57.1 \
 && pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu
COPY app ./app
VOLUME ["/data"]
EXPOSE 8002
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8002"]
