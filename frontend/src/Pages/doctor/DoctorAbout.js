import React, { useState } from "react";
import { Favorite, Visibility, FlashOn } from "@mui/icons-material";
import DoctorHeader from "../../Component/DoctorHeader";
import DoctorFooter from "../../Component/DoctorFooter";

const DoctorAbout = () => {
  const [hovered, setHovered] = useState(null);

  const cardBaseStyle = {
    flex: "1",
    minWidth: "300px",
    maxWidth: "500px",
    padding: "30px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    textAlign: "left",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  };

  const iconBoxBaseStyle = {
    background: "#e6f0ff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    width: "60px",
    height: "60px",
    marginBottom: "15px",
    transition: "background 0.3s ease",
  };
  return (
    <>
      <DoctorHeader />

      {/* Top Section */}
      <section
        style={{
          background: "linear-gradient(to bottom, #f0f7ff, #ffffff)",
          padding: "80px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#e6f0ff",
            borderRadius: "40px",
            width: "100px",
            height: "100px",
            marginBottom: "20px",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Favorite style={{ fontSize: "50px", color: "#0066ff" }} />
        </div>

        <h1
          style={{
            fontSize: "52px",
            fontWeight: "bold",
            marginBottom: "15px",
          }}
        >
          About <span style={{ color: "#0066ff" }}>StrokeWatch</span>
        </h1>
        <p
          style={{
            wordSpacing: "5px",
            maxWidth: "800px",
            margin: "0 auto",
            color: "#7f7878ff",
            fontSize: "18px",
          }}
        >
          Pioneering the future of stroke care through innovative technology and
          compassionate healthcare solutions.
        </p>
      </section>

      {/* Mission Section */}
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2
          style={{
            fontSize: "40px",
            fontWeight: "bold",
            marginBottom: "20px",
            color: "#333",
          }}
        >
          Our Mission
        </h2>
        <p
          style={{
            wordSpacing: "5px",
            maxWidth: "800px",
            margin: "0 auto",
            color: "#7f7878ff",
            fontSize: "18px",
            lineHeight: "1.8",
          }}
        >
          StrokeWatch was founded with a singular vision: to bridge the critical
          gap between stroke symptom onset and medical intervention. Every
          minute counts in stroke care, and our platform ensures that no symptom
          goes unnoticed. By combining advanced AI technology with human
          compassion, we aim to save lives and empower patients with timely
          healthcare support.
        </p>
      </section>

      {/* Vision & Impact Section */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          padding: "60px 20px",
          flexWrap: "wrap",
        }}
      >
        {/* Vision Card */}
        <div
          style={{
            ...cardBaseStyle,
            ...(hovered === "vision"
              ? {
                  transform: "translateY(-10px)",
                  boxShadow: "0 10px 25px rgba(0, 102, 255, 0.2)",
                }
              : {}),
          }}
          onMouseEnter={() => setHovered("vision")}
          onMouseLeave={() => setHovered(null)}
        >
          <div
            style={{
              ...iconBoxBaseStyle,
              ...(hovered === "vision" ? { background: "#d0e2ff" } : {}),
            }}
          >
            <Visibility style={{ fontSize: "30px", color: "#0066ff" }} />
          </div>
          <h3 style={{ fontSize: "24px", fontWeight: "bold" }}>Our Vision</h3>
          <p
            style={{ color: "#7f7878ff", lineHeight: "1.8", fontSize: "16px" }}
          >
            To create a world where stroke detection and treatment are seamless,
            timely, and accessible to everyone, regardless of location or
            socioeconomic status.
          </p>
        </div>

        {/* Impact Card */}
        <div
          style={{
            ...cardBaseStyle,
            ...(hovered === "impact"
              ? {
                  transform: "translateY(-10px)",
                  boxShadow: "0 10px 25px rgba(0, 102, 255, 0.2)",
                }
              : {}),
          }}
          onMouseEnter={() => setHovered("impact")}
          onMouseLeave={() => setHovered(null)}
        >
          <div
            style={{
              ...iconBoxBaseStyle,
              ...(hovered === "impact" ? { background: "#d0e2ff" } : {}),
            }}
          >
            <FlashOn style={{ fontSize: "30px", color: "#0066ff" }} />
          </div>
          <h3 style={{ fontSize: "24px", fontWeight: "bold" }}>Our Impact</h3>
          <p
            style={{ color: "#7f7878ff", lineHeight: "1.8", fontSize: "16px" }}
          >
            Since our inception, we've helped reduce stroke response times by an
            average of 45 minutes and improved patient outcomes through early
            detection and intervention.
          </p>
        </div>
      </section>

      {/* Expert Medical Team Section */}
      <section
        style={{
          padding: "60px 20px",
          textAlign: "center",
          background: "#f9fbff",
        }}
      >
        <h2
          style={{
            fontSize: "40px",
            fontWeight: "bold",
            marginBottom: "20px",
            color: "#333",
          }}
        >
          Expert Medical Team
        </h2>
        <p
          style={{
            wordSpacing: "5px",
            maxWidth: "800px",
            margin: "0 auto",
            color: "#7f7878ff",
            fontSize: "18px",
            lineHeight: "1.8",
          }}
        >
          Our platform is guided by leading neurologists, emergency medicine
          specialists, and stroke care experts from top medical institutions.
        </p>
      </section>
      <DoctorFooter />
    </>
  );
};

export default DoctorAbout;
