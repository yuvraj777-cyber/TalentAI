def calculate_match(resume_skills, job_skills):

    matched = list(set(resume_skills) & set(job_skills))
    missing = list(set(job_skills) - set(resume_skills))

    score = (
        len(matched) / len(job_skills)
    ) * 100 if job_skills else 0

    recommendation = ""

    if missing:
        recommendation = (
            "To improve your match score, learn: "
            + ", ".join(missing)
        )
    else:
        recommendation = (
            "Excellent! You match all required skills."
        )

    return {
        "score": round(score, 2),
        "matched_skills": matched,
        "missing_skills": missing,
        "recommendation": recommendation
    }