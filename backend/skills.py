SKILLS_DATABASE = [
    "Python",
    "Java",
    "C++",
    "C",
    "JavaScript",
    "TypeScript",
    "React",
    "Angular",
    "Vue",
    "Node.js",
    "Express",
    "Flask",
    "Django",
    "Spring Boot",
    "HTML",
    "CSS",
    "Bootstrap",
    "Tailwind",

    "SQL",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "SQLite",

    "Git",
    "GitHub",
    "Docker",
    "Kubernetes",

    "AWS",
    "Azure",
    "Google Cloud",

    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Science",
    "Data Analysis",

    "Pandas",
    "NumPy",
    "Scikit-Learn",
    "TensorFlow",
    "PyTorch",

    "Power BI",
    "Tableau",

    "REST API",
    "GraphQL",

    "Linux",
    "Operating Systems",
    "Computer Networks",
    "Cyber Security"
]


def extract_skills(text):

    found_skills = []

    text = text.lower()

    for skill in SKILLS_DATABASE:
        if skill.lower() in text:
            found_skills.append(skill)

    return found_skills