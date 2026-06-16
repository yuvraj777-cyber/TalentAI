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

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "auto",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1>🚀 TalentAI Dashboard</h1>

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
    </div>
  );
}

export default App;