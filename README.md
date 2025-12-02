# CipherKey – Password Generator

A simple Flask-based web app that generates strong random passwords with a cyberpunk-themed UI.

## Features

- Choose password length (4–64 characters).
- Toggle lowercase, uppercase, digits, and symbols.
- Password strength indicator based on length and character variety.
- One-click copy to clipboard.
- Dark, cybersecurity-inspired neon UI.

## Tech Stack

- Backend: Python, Flask  
- Frontend: HTML, CSS, JavaScript  

## Project Structure

- `app.py` – main Flask application and password generation logic  
- `templates/index.html` – main page layout  
- `static/style.css` – cyberpunk dark theme styles  
- `static/script.js` – frontend logic and API calls  

## How to Run

1. (Optional) Create and activate a virtual environment:
python -m venv venv

Windows
venv\Scripts\activate

Linux/macOS
source venv/bin/activate


2. Install dependencies:
pip install flask


3. Start the app:
python app.py


4. Open the browser and go to:
http://127.0.0.1:5000



## How It Works

- The frontend sends a JSON POST request to the `/generate` endpoint with:
- desired length
- whether to include lowercase, uppercase, digits, and symbols
- The backend builds a character set from these options, generates a random password, and returns it as JSON.
- The UI displays the password, updates a strength bar, and allows one-click copy.

## Password Strength Tips

- Use at least 12–16 characters for important accounts.
- Include a mix of uppercase, lowercase, numbers, and symbols.
- Avoid dictionary words, names, or personal information.
- Do not reuse the same password across multiple sites.

## Future Improvements

- Add a toggle to show/hide the password.
- Add entropy-based strength calculation.
- Allow users to download generated passwords as a file.
