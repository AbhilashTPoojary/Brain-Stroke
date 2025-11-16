import React, { useState, useEffect } from "react";
import UserHeader from "../../Component/UserHeader";
import axios from "axios";
import PatientFooter from "../../Component/PatientFooter";
import symptomsIcon from "../../assets/symptoms-icon.png"; // ✅ your local icon (replace path)

function Symptoms() {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    doctorId: "",
    description: "",
    image: null,
  });

  const [descriptionTouched, setDescriptionTouched] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error("Error fetching doctors", err));
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      if (name === "description") {
        if (/^[a-zA-Z0-9\s]*$/.test(value)) {
          setFormData({ ...formData, [name]: value });
        }
      } else {
        setFormData({ ...formData, [name]: value });
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const patientId = localStorage.getItem("userId");
    if (!patientId) {
      alert("Patient session not found. Please log in again.");
      return;
    }

    if (!formData.description.trim()) {
      alert("Description is required");
      return;
    }
    if (!/^[a-zA-Z0-9\s]*$/.test(formData.description)) {
      alert("Description must only contain letters, numbers, and spaces");
      return;
    }

    const data = new FormData();
    data.append("doctor_id", formData.doctorId);
    data.append("patient_id", patientId);
    data.append("description", formData.description);
    data.append("image", formData.image);

    axios
      .post("http://localhost:5000/api/symptoms-register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => alert("Symptoms submitted successfully"))
      .catch((err) => console.error("Error submitting symptoms", err));
  };

  return (
    <>
      {/* Inline CSS */}
      <style>{`
        .symptoms-header {
          text-align: center;
          margin: 30px 0 20px;
        }
        .symptoms-icon {
          width: 60px;
          height: 60px;
          margin-bottom: 10px;
          transition: transform 0.3s, filter 0.3s;
        }
        .symptoms-icon:hover {
          transform: scale(1.2);
          filter: drop-shadow(0px 4px 6px rgba(0,0,0,0.2));
        }
        .symptoms-title {
          font-size: 30px;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 8px;
        }
        .symptoms-subtitle {
          font-size: 15px;
          color: #666;
        }
        .symptoms-container {
  max-width: 700px;
  margin: 20px auto 40px;
  padding: 30px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transform: scale(1);
}
.symptoms-container:hover {
  transform: scale(1.02) translateY(-8px);
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.2);
}
        .symptoms-form .form-group {
          margin-bottom: 20px;
        }
        .form-label {
          display: block;
          font-weight: 600;
          margin-bottom: 8px;
          color: #34495e;
        }
        .form-select,
        .form-textarea,
        .form-file-input {
          width: 100%;
          padding: 12px;
          border: 1px solid #dcdcdc;
          border-radius: 8px;
          font-size: 15px;
          transition: border-color 0.3s;
        }
        .form-select:focus,
        .form-textarea:focus,
        .form-file-input:focus {
          border-color: #3498db;
          outline: none;
        }
        .form-textarea {
          min-height: 100px;
          resize: vertical;
        }
        .validation-error {
          margin-top: 5px;
          font-size: 13px;
          color: #e74c3c;
        }
        .submit-button {
          width: 100%;
          padding: 14px;
          background: linear-gradient(90deg, #3498db, #8e44ad);
          border: none;
          border-radius: 8px;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .submit-button:hover {
          transform: scale(1.02);
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12);
        }
          .fast-awareness {
  text-align: center;
  margin: 60px auto;
  max-width: 1000px;
  padding: 0 20px;
}
.fast-title {
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 10px;
}
.fast-subtitle {
  font-size: 16px;
  color: #666;
  margin-bottom: 30px;
}
.fast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
.fast-card {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 25px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.fast-card:hover {
  transform: scale(1.05) translateY(-8px);
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
}
.fast-circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(231, 76, 60, 0.1);
  color: #e74c3c;
  font-weight: bold;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
}
.fast-card h3 {
  color: #e74c3c;
  margin-bottom: 10px;
}
.fast-card p {
  font-size: 14px;
  color: #555;
  line-height: 1.5;
}

      `}</style>

      <UserHeader />

      {/* Title + Icon OUTSIDE the form card */}
      <div className="symptoms-header">
        <img
          src={symptomsIcon}
          alt="Report Symptoms"
          className="symptoms-icon"
        />
        <h2 className="symptoms-title">Report Your Symptoms</h2>
        <p className="symptoms-subtitle">
          Share your symptoms with your healthcare provider securely
        </p>
      </div>

      {/* Form Container */}
      <div className="symptoms-container">
        <form onSubmit={handleSubmit} className="symptoms-form">
          {/* Doctor Dropdown */}
          <div className="form-group">
            <label className="form-label">Select Doctor</label>
            <select
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
              required
              className="form-select"
            >
              <option value="">Choose your doctor...</option>
              {doctors.map((doc) => (
                <option
                  key={doc.doctor_id || doc.id}
                  value={doc.doctor_id || doc.id}
                >
                  {doc.name}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Symptom Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              onBlur={() => setDescriptionTouched(true)}
              placeholder="Please describe your symptoms in detail..."
              required
              className="form-textarea"
            />
            {descriptionTouched && formData.description.trim() === "" && (
              <div className="validation-error">Description is required</div>
            )}
            {descriptionTouched &&
              formData.description.trim() !== "" &&
              !/^[a-zA-Z0-9\s]*$/.test(formData.description) && (
                <div className="validation-error">
                  Only letters, numbers and spaces allowed
                </div>
              )}
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label className="form-label">Upload Image (Optional)</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="form-file-input"
            />
          </div>

          <button type="submit" className="submit-button">
            Submit Report
          </button>
        </form>
      </div>
      {/* FAST Awareness Section */}
      <div className="fast-awareness">
        <h2 className="fast-title">Recognize Stroke Symptoms: F.A.S.T.</h2>
        <p className="fast-subtitle">
          Learn the critical warning signs that require immediate medical
          attention
        </p>
        <div className="fast-grid">
          <div className="fast-card">
            <div className="fast-circle">F</div>
            <h3>Face Drooping</h3>
            <p>
              Is one side of the face drooping or numb? Ask the person to smile.
              Is the smile uneven or lopsided?
            </p>
          </div>
          <div className="fast-card">
            <div className="fast-circle">A</div>
            <h3>Arm Weakness</h3>
            <p>
              Is one arm weak or numb? Ask the person to raise both arms. Does
              one arm drift downward?
            </p>
          </div>
          <div className="fast-card">
            <div className="fast-circle">S</div>
            <h3>Speech Difficulty</h3>
            <p>
              Is speech slurred or strange? Ask the person to repeat a simple
              phrase. Are the words slurred or odd?
            </p>
          </div>
          <div className="fast-card">
            <div className="fast-circle">T</div>
            <h3>Time to Act</h3>
            <p>
              If any of these signs are present, note the time and seek medical
              help immediately. Contact your doctor or visit the nearest
              hospital without delay.
            </p>
          </div>
        </div>
      </div>

      <PatientFooter />
    </>
  );
}

export default Symptoms;
