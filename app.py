from flask import Flask, render_template, request, jsonify
import string
import random

app = Flask(__name__)

def generate_password(length, use_lower, use_upper, use_digits, use_symbols):
    chars = ""
    if use_lower:
        chars += string.ascii_lowercase
    if use_upper:
        chars += string.ascii_uppercase
    if use_digits:
        chars += string.digits
    if use_symbols:
        chars += string.punctuation

    # fallback if user disabled everything
    if not chars:
        chars = string.ascii_letters + string.digits

    password = "".join(random.choice(chars) for _ in range(length))
    return password

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json()

    length = int(data.get("length", 12))
    use_lower = bool(data.get("use_lower", True))
    use_upper = bool(data.get("use_upper", True))
    use_digits = bool(data.get("use_digits", True))
    use_symbols = bool(data.get("use_symbols", True))

    # clamp length
    if length < 4:
        length = 4
    if length > 64:
        length = 64

    password = generate_password(length, use_lower, use_upper, use_digits, use_symbols)
    return jsonify({"password": password})

if __name__ == "__main__":
    app.run(debug=True)
