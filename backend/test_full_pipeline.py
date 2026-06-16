from resume_parser import extract_text_from_pdf
from skills import extract_skills
from matcher import calculate_match

# Step 1
resume_text = extract_text_from_pdf("testresume.pdf")

# Step 2
resume_skills = extract_skills(resume_text)

# Step 3
job_skills = [
    "Python",
    "SQL",
    "AWS",
    "Machine Learning",
    "Git"
]

# Step 4
result = calculate_match(
    resume_skills,
    job_skills
)

print("Resume Skills:")
print(resume_skills)

print("\nMatch Result:")
print(result)