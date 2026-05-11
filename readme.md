# AI Interview Generator

This is an interview question generator built with FastAPI and Gemini AI. The app lets a user select a job title and then generates a set of thoughtful interview questions based on that role.

## What this project does

- Provides a web interface for selecting a job title
- Sends the selected title to a FastAPI backend
- Uses Gemini AI to generate interview questions
- Displays the questions in a clean, readable format
- Handles errors cleanly and logs backend failures for debugging

## Who this README is for

- Technical users: setup and run the app locally, understand the code structure, and extend the service
- Non-technical users: understand how the app works and how to start it with minimal commands

## Project structure

```
ai-interview-generator/
│
├── app/
│   ├── main.py
│   ├── services/
│   │   └── gemini_service.py
│   ├── schemas/
│   │   └── interview.py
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

## Prerequisites

- Python 3.11 or newer
- A Gemini API key stored in a `.env` file
- `pip` available in your environment

## Setup and running locally

1. Clone the repository

```bash
git clone https://github.com/ai-interview-generator.git
cd ai-interview-generator
```

2. Create a virtual environment

```bash
python -m venv venv
```

3. Activate the virtual environment

- Windows PowerShell:

```powershell
venv\Scripts\Activate.ps1
```

- Windows Command Prompt:

```cmd
venv\Scripts\activate.bat
```

4. Install dependencies

```bash
pip install -r requirements.txt
```

5. Create a `.env` file in the project root with your Gemini key

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

6. Start the app

```bash
uvicorn app.main:app --reload
```

7. Open the app in your browser

Navigate to `http://127.0.0.1:8000/`

## Using the app

- Select a job title from the dropdown
- Click **Generate Questions**
- View the formatted questions on screen
- If Gemini is unavailable, the app shows a friendly downtime message

## Notes for non-technical users

- The app is designed to be simple: just choose a role and generate questions
- If the page shows an error, it may mean the backend service is not running or the Gemini API is unavailable
- Ask a developer to check the `.env` file if the app fails to start

## Notes for developers

- `app/main.py` defines the FastAPI routes and serves the frontend
- `app/services/gemini_service.py` calls Gemini AI and logs errors to `app.log`
- `app/schemas/interview.py` validates incoming request data using Pydantic
- `app/static/` holds the frontend HTML, CSS, and client-side JS

## Troubleshooting

- If the app fails to start, verify that Python is installed and the virtual environment is active
- If the Gemini request fails, check `app.log` for logged errors
- Make sure `GEMINI_API_KEY` is present in `.env`
