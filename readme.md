# AI Interview Generator

A simple FastAPI application that generates interview questions using Gemini AI.

## Features

- Enter a job title
- Generate AI-powered interview questions
- Clean frontend UI
- FastAPI backend
- Gemini AI integration

## Folder Structure
```
ai-interview-generator/
│
├── app/
│   ├── main.py
│   │
│   ├── services/
│   │   └── gemini_service.py
│   │
│   ├── schemas/
│   │   └── interview.py
│   │
│   └── static/
│       ├── index.html
│       ├── style.css
│       └── app.js
│
├── .env
├── requirements.txt
├── README.md
└── .gitignore
```

## Setup

## Clone Project

```bash
git clone ai-interview-generator
```


## Create Virtual Environment
python -m venv venv

## Activate Virtual Environment
for windows
```
venv\Scripts\activate
```

## Install Dependencies
```
pip install -r requirements.txt
```