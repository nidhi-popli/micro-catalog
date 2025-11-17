FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app ./app

ENV FLASK_APP=app
ENV PYTHONUNBUFFERED=1

CMD ["python", "-c", "from app import create_app; app = create_app(); app.run(host='0.0.0.0', port=4000)"]
