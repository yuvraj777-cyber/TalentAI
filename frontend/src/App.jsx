import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null);

  const [jobDescription, setJobDescription] = useState(
    "Python SQL AWS Git Machine Learning"
  );

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/upload-resume",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error(error);
    }
  };

  const getDecision = () => {
    if (!data) return "";

    const score = data.result.score;

    if (score >= 70)
      return "✅ Proceed to Interview";

    if (score >= 40)
      return "🟡 Manual Review Required";

    return "🔴 Skill Gap Detected";
  };

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "auto",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1>🚀 TalentAI Recruitment Dashboard</h1>

      <hr />

      <h2>📊 Recruiter Analytics</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h3>127</h3>
          <p>Total Candidates</p>
        </div>

        <div>
          <h3>42</h3>
          <p>Qualified</p>
        </div>

        <div>
          <h3>35</h3>
          <p>Pending Review</p>
        </div>

        <div>
          <h3>50</h3>
          <p>Rejected</p>
        </div>
      </div>

      <hr />

      <h2>📄 Upload Resume</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <textarea
        rows="8"
        cols="80"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        placeholder="Paste Job Description Here"
      />

      <br />
      <br />

      <button onClick={handleUpload}>
        Upload Resume
      </button>

      {data && (
        <>
          <hr />

          <h2>
            🎯 Match Score: {data.result.score}%
          </h2>

          <h2>
            🤖 AI Decision: {getDecision()}
          </h2>

          <h3>✅ Matched Skills</h3>
          <ul>
            {data.result.matched_skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <h3>❌ Missing Skills</h3>
          <ul>
            {data.result.missing_skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <h3>💡 Recommendation</h3>
          <p>{data.result.recommendation}</p>

          <h3>📄 Resume Skills</h3>
          <ul>
            {data.resume_skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <h3>🧑‍💼 Job Skills</h3>
          <ul>
            {data.job_skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </>
      )}

      <hr />

      <h2>🏆 Top Ranked Candidates</h2>

      <ol>
        <li>Alex - 92%</li>
        <li>Priya - 87%</li>
        <li>Rahul - 81%</li>
      </ol>
    </div>
  );
}

export default App;