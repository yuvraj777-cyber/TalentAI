from skills import extract_skills

sample_text = """
I know Python, SQL, AWS and Machine Learning.
I have worked with Git and Flask.
"""

skills = extract_skills(sample_text)

print(skills)