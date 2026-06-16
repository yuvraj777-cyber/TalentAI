from flask import Flask, jsonify, request
from flask_cors import CORS
import os

from resume_parser import extract_text_from_pdf
from skills import extract_skills
from matcher import calculate_match

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"


@app.route("/")
def home():
    return jsonify({
        "project": "TalentAI",
        "status": "Backend Running"
    })


@app.route("/upload-resume", methods=["POST"])
def upload_resume():

    if "resume" not in request.files:
        return jsonify({
            "error": "No file uploaded"
        }), 400

    file = request.files["resume"]

    filepath = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    file.save(filepath)

    resume_text = extract_text_from_pdf(filepath)

    resume_skills = extract_skills(
        resume_text
    )

    job_description = request.form.get(
        "jobDescription",
        ""
    )

    job_skills = extract_skills(
        job_description
    )

    result = calculate_match(
        resume_skills,
        job_skills
    )

    return jsonify({
        "resume_skills": resume_skills,
        "job_skills": job_skills,
        "result": result
    })


if __name__ == "__main__":
    app.run(debug=True)