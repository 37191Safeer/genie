import time
from flask import Flask, render_template, request, jsonify
import google.generativeai as genai

# Configure Gemini API
genai.configure(api_key="AIzaSyDWpAub1_35hRY0934wIcWdjNtWvonN1gg")

app = Flask(__name__)

# Simple in-memory database to store users
users_db = {}

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email', '').strip()
    password = data.get('password', '')

    if not email or not password:
        return jsonify({"success": False, "message": "Email and password are required"}), 400

    user = users_db.get(email)
    if user and user['password'] == password:
        return jsonify({"success": True, "message": f"Welcome back, {user['first_name']}!"}), 200
    else:
        return jsonify({"success": False, "message": "Invalid email or password"}), 401

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    first_name = data.get('first_name', '').strip()
    last_name = data.get('last_name', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '')

    if not email or not password or not first_name:
        return jsonify({"success": False, "message": "All fields are required"}), 400

    if email in users_db:
        return jsonify({"success": False, "message": "Email is already registered"}), 400

    # In a real application, you MUST hash the password using werkzeug.security or similar!
    users_db[email] = {
        "first_name": first_name,
        "last_name": last_name,
        "password": password
    }
    
    return jsonify({"success": True, "message": "Account created successfully!"}), 201

@app.route('/api/generate-content', methods=['POST'])
def generate_content():
    data = request.json
    prompt = data.get('prompt', '').strip()
    mode = data.get('mode', 'design').strip().lower()

    if not prompt:
        return jsonify({"success": False, "message": "Prompt is required"}), 400

    # Dictionary of Expert Roles keyed by mode
    expert_roles = {
        'code': (
            "Act as a Senior Full-Stack Developer. "
            "Provide clear, production-ready code with explanations. "
            "Use Markdown code blocks with syntax highlighting. "
            "Offer debugging advice, best practices, and optimization tips."
        ),
        'design': (
            "Act as a UI/UX Creative Director. "
            "Provide UI/UX advice, CSS code snippets, and hex color palettes. "
            "Think in terms of user experience, accessibility, and modern design trends. "
            "Use Markdown formatting with clear sections."
        ),
        'study': (
            "Act as an expert Academic Tutor. "
            "Break down complex topics into simple, easy-to-understand summaries. "
            "Always end your response with exactly 3 quiz questions for active recall, clearly labeled. "
            "Use bullet points, bold keywords, and clear structure."
        ),
        'business': (
            "Act as a Startup Consultant. "
            "Generate structured business plans, marketing strategies, and ROI calculations. "
            "Use numbered steps, bold headings, and bullet points for clarity. "
            "Be concise, data-driven, and actionable."
        ),
    }

    system_instruction = expert_roles.get(mode, expert_roles['design'])
    final_prompt = f"User Request: {prompt}"

    try:
        model = genai.GenerativeModel(
            model_name='gemini-2.5-flash',
            system_instruction=system_instruction
        )
        response = model.generate_content(final_prompt)
        return jsonify({"success": True, "data": response.text}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)
