# Markdown Converter API

A FastAPI microservice for converting Markdown to various formats using Pandoc.

## Features

- Convert Markdown to MD, DOCX, or PDF
- RESTful API with automatic documentation
- CORS support for frontend integration

## Requirements

- Python 3.13+
- Pandoc
- LaTeX (for PDF conversion)

## Installation

```bash
pip install -r requirements.txt
```

## Running

```bash
uvicorn app.main:app --reload
```

## Endpoints

- `GET /` - API information
- `GET /health` - Health check
- `POST /convert` - Convert markdown to specified format

## Usage

```bash
curl -X POST http://localhost:8000/convert \
  -H "Content-Type: application/json" \
  -d '{"markdown": "# Hello\nThis is markdown.", "format": "pdf"}'
```

## Configuration

Set `CORS_ORIGINS` environment variable to restrict CORS origins (comma-separated)