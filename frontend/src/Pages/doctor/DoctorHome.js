import DoctorFooter from "../../Component/DoctorFooter";
import DoctorHeader from "../../Component/DoctorHeader";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import { useState, useEffect } from "react";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import axios from "axios";
function DoctorHome() {
  const [showMore, setShowMore] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };
  return (
    <div>
      <div className="hero_area">
        <div className="hero_bg_box">
          <img src="images/background.png" alt="" />
        </div>
        <DoctorHeader />
        {/* slider section */}
        <section className="slider_section ">
          <div
            id="customCarousel1"
            className="carousel slide"
            data-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="container ">
                  <div className="row">
                    <div className="col-md-7">
                      <div className="detail-box text-center">
                        {/* Icon badge */}
                        <div
                          style={{
                            width: 72, // badge size
                            height: 72,
                            background: "#e6f0ff", // light blue chip
                            borderRadius: 16, // rounded square
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 16px", // center above heading
                            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                          }}
                        >
                          <PsychologyOutlinedIcon
                            style={{
                              fontSize: 40, // icon size
                              color: "#2563eb",
                            }}
                          />
                        </div>

                        {/* Title */}
                        <h1
                          style={{
                            fontWeight: 700,
                            fontSize: "36px",
                            lineHeight: 1.2,
                          }}
                        >
                          <span style={{ color: "#000" }}>Brain Stroke</span>{" "}
                          <span style={{ color: "#2563eb" }}>
                            Awareness &amp; Care
                          </span>
                        </h1>

                        {/* Subtitle */}
                        <p
                          className="mt-3 text-muted"
                          style={{ fontSize: 16, lineHeight: 1.6 }}
                        >
                          We are dedicated to providing expert care and support
                          for brain stroke patients. Our team offers advanced
                          monitoring, rapid intervention, and personalized
                          rehabilitation to improve recovery and quality of
                          life.
                        </p>

                        {/* Button */}
                        <div className="btn-box mt-4 d-flex justify-content-center">
                          <a
                            href="/doctorabout"
                            className="btn btn-primary px-4 py-2"
                            style={{ width: 200, borderRadius: 8 }}
                          >
                            Learn About Us
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item ">
                <div className="container ">
                  <div className="row">
                    <div className="col-md-7">
                      <div className="detail-box text-center">
                        {/* Icon */}
                        <div className="mb-3">
                          <i
                            className="bi bi-activity"
                            style={{
                              fontSize: "25px",
                              color: "#2563eb",
                              background: "#e0f2fe",
                              padding: "15px",
                              borderRadius: "12px",
                              display: "inline-block",
                            }}
                          ></i>
                        </div>

                        {/* Title */}
                        <h1
                          style={{
                            fontWeight: 700,
                            fontSize: "36px",
                            lineHeight: 1.2,
                          }}
                        >
                          <span style={{ color: "#000" }}>
                            AI-Powered Brain Stroke
                          </span>{" "}
                          <span style={{ color: "#2563eb" }}>
                            Prediction System
                          </span>
                        </h1>

                        {/* Subtitle */}
                        <p
                          className="mt-3 text-muted"
                          style={{ fontSize: "16px", lineHeight: 1.6 }}
                        >
                          Leverage advanced machine learning to predict the risk
                          of brain stroke. Our system analyzes patient health
                          data to assist doctors in providing timely diagnosis
                          and preventive care.
                        </p>

                        {/* Buttons */}
                        <div className="btn-box mt-4 d-flex justify-content-center gap-3">
                          <a
                            href="http://127.0.0.1:5001/"
                            className="btn btn-primary px-4 py-2"
                            style={{ width: "220px", borderRadius: "8px" }}
                          >
                            Predict Stroke Risk →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="container ">
                  <div className="row">
                    <div className="col-md-7">
                      <div className="detail-box text-center">
                        {/* Icon */}
                        <div className="mb-3">
                          <i
                            className="bi bi-clipboard-pulse"
                            style={{
                              fontSize: "25px",
                              color: "#2563eb",
                              background: "#e0f2fe",
                              padding: "15px",
                              borderRadius: "12px",
                              display: "inline-block",
                            }}
                          ></i>
                        </div>

                        {/* Title */}
                        <h1
                          style={{
                            fontWeight: 700,
                            fontSize: "36px",
                            lineHeight: 1.2,
                          }}
                        >
                          <span style={{ color: "#000" }}>
                            Patient-Assigned
                          </span>{" "}
                          <span style={{ color: "#2563eb" }}>Symptoms</span>
                        </h1>

                        {/* Subtitle */}
                        <p
                          className="mt-3 text-muted"
                          style={{ fontSize: 16, lineHeight: 1.6 }}
                        >
                          Access detailed symptom reports submitted by your
                          patients. Review, analyze, and provide timely medical
                          advice to improve patient outcomes and ensure better
                          stroke management.
                        </p>

                        {/* Button */}
                        <div className="btn-box mt-4 d-flex justify-content-center">
                          <a
                            href="/viewsymptomdoctor"
                            className="btn btn-primary px-4 py-2"
                            style={{ width: 249, borderRadius: 8 }}
                          >
                            View Assigned Symptoms →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ol className="carousel-indicators">
              <li
                data-target="#customCarousel1"
                data-slide-to={0}
                className="active"
              />
              <li data-target="#customCarousel1" data-slide-to={1} />
              <li data-target="#customCarousel1" data-slide-to={2} />
            </ol>
          </div>
        </section>
        {/* end slider section */}
      </div>
      {/* department section */}
      <section className="department_section layout_padding">
        <div className="department_container">
          <div className="container ">
            <div className="heading_container heading_center">
              <h2>Stroke Care Departments</h2>
              <p>
                Our specialized departments focus on comprehensive brain stroke
                care, from emergency response to rehabilitation and support.
              </p>
            </div>
            <div className="row">
              <div className="col-md-3">
                <div className="box">
                  {/* Icon Circle */}
                  <div
                    className="img-box"
                    style={{
                      background: "#2563eb", // solid blue circle
                      borderRadius: "50%",
                      width: "100px",
                      height: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      margin: "0 auto 15px auto",
                    }}
                  >
                    <img
                      src="images/s1.png"
                      alt=""
                      style={{ width: "50px", height: "50px" }}
                    />
                  </div>

                  {/* Text */}
                  <div className="detail-box text-center">
                    <h5 style={{ fontWeight: "700" }}>NEUROLOGY</h5>
                    <p>
                      Expert diagnosis and treatment of brain strokes and
                      neurological disorders by experienced specialists.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="box">
                  <div
                    className="img-box"
                    style={{
                      background: "#2563eb", // solid blue
                      borderRadius: "50%",
                      width: "100px",
                      height: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      margin: "0 auto 15px auto",
                    }}
                  >
                    <img
                      src="images/s2.png"
                      alt=""
                      style={{ width: "50px", height: "50px" }}
                    />
                  </div>

                  <div className="detail-box text-center">
                    <h5 style={{ fontWeight: "700" }}>EMERGENCY CARE</h5>
                    <p>
                      Rapid response and immediate care for stroke symptoms to
                      minimize brain damage and improve recovery chances.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="box">
                  {/* Icon Circle */}
                  <div
                    className="img-box"
                    style={{
                      background: "#2563eb", // solid blue circle
                      borderRadius: "50%",
                      width: "100px",
                      height: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      margin: "0 auto 15px auto",
                    }}
                  >
                    <img
                      src="images/s3.png"
                      alt=""
                      style={{ width: "50px", height: "50px" }}
                    />
                  </div>

                  {/* Text */}
                  <div className="detail-box text-center">
                    <h5 style={{ fontWeight: "700" }}>REHABILITATION</h5>
                    <p>
                      Personalized rehabilitation programs to help stroke
                      survivors regain mobility, speech, and independence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="box">
                  {/* Icon Circle */}
                  <div
                    className="img-box"
                    style={{
                      background: "#2563eb", // solid blue circle
                      borderRadius: "50%",
                      width: "100px",
                      height: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      margin: "0 auto 15px auto",
                    }}
                  >
                    <img
                      src="images/s4.png"
                      alt=""
                      style={{ width: "50px", height: "50px" }}
                    />
                  </div>

                  {/* Text */}
                  <div className="detail-box text-center">
                    <h5 style={{ fontWeight: "700" }}>SUPPORT & COUNSELING</h5>
                    <p>
                      Emotional and psychological support for patients and
                      families coping with the effects of brain stroke.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* end department section */}
      {/* about section */}
      <section className="about_section layout_margin-bottom">
        <div className="container">
          <div className="row">
            {/* Left Image */}
            <div className="col-md-6">
              <div className="img-box">
                <img src="images/about-img.jpg" alt="" />
              </div>
            </div>

            {/* Right Text */}
            <div className="col-md-6">
              <div className="detail-box">
                <div className="heading_container">
                  <h2>
                    About <span>Brain Stroke Care</span>
                  </h2>
                </div>
                <p>
                  Our mission is to raise awareness about brain strokes and
                  provide comprehensive care for patients. We offer advanced
                  diagnostics, emergency treatment, rehabilitation, and ongoing
                  support to help patients recover and lead fulfilling lives.
                </p>

                {/* Toggle Button */}
                <a
                  href="#!"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowMore(!showMore);
                  }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  style={{
                    display: "inline-block",
                    marginTop: "10px",
                    background: isHovered ? "#fff" : "#e0f2fe", // hover → white
                    color: "#000", // black text
                    fontWeight: "600",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    border: "1px solid #e0f2fe", // keeps border visible when white
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  {showMore ? "Learn Less" : "Learn More"}
                </a>
              </div>
            </div>
          </div>

          {/* Extra Section */}
          {showMore && (
            <div className="mt-4">
              {/* Stroke Definition Box */}
              <div
                className="p-4 mb-4"
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  background: "#fff",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                }}
              >
                <h3
                  style={{
                    fontWeight: "700",
                    fontSize: "22px",
                    marginBottom: "10px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <PsychologyOutlinedIcon
                    style={{ color: "#2563eb", fontSize: "28px" }}
                  />
                  Stroke Definition
                </h3>
                <p
                  style={{ color: "#555", fontSize: "16px", lineHeight: "1.6" }}
                >
                  A stroke occurs when blood flow to part of the brain is
                  interrupted or reduced, preventing brain tissue from getting
                  oxygen and nutrients. Brain cells begin to die within minutes,
                  making stroke a true medical emergency requiring immediate
                  intervention.
                </p>
              </div>

              {/* Two Cards */}
              <div className="row">
                {/* Ischemic Stroke */}
                <div className="col-md-6 mb-3">
                  <div
                    style={{
                      border: "1px solid #f0f0f0",
                      borderRadius: "12px",
                      padding: "20px",
                      background: "#fff",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        background: "#fee2e2",
                        width: "50px",
                        height: "50px",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "10px",
                      }}
                    >
                      <FlashOnIcon style={{ color: "#dc2626" }} />
                    </div>
                    <h5 style={{ fontWeight: "700" }}>Ischemic Stroke</h5>
                    <span
                      style={{
                        display: "inline-block",
                        background: "#dc2626",
                        color: "#fff",
                        fontSize: "12px",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        margin: "8px 0",
                      }}
                    >
                      85% of all strokes
                    </span>
                    <p style={{ fontSize: "15px", color: "#555" }}>
                      Occurs when blood clots or other debris block blood
                      vessels in the brain. Often caused by atherosclerosis
                      (hardening of arteries) or heart conditions that create
                      clots.
                    </p>
                  </div>
                </div>

                {/* Hemorrhagic Stroke */}
                <div className="col-md-6 mb-3">
                  <div
                    style={{
                      border: "1px solid #f0f0f0",
                      borderRadius: "12px",
                      padding: "20px",
                      background: "#fff",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        background: "#fef3c7",
                        width: "50px",
                        height: "50px",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "10px",
                      }}
                    >
                      <FavoriteBorderIcon style={{ color: "#d97706" }} />
                    </div>
                    <h5 style={{ fontWeight: "700" }}>Hemorrhagic Stroke</h5>
                    <span
                      style={{
                        display: "inline-block",
                        background: "#fef3c7",
                        color: "#92400e",
                        fontSize: "12px",
                        padding: "4px 10px",
                        borderRadius: "12px",
                        margin: "8px 0",
                      }}
                    >
                      15% of all strokes
                    </span>
                    <p style={{ fontSize: "15px", color: "#555" }}>
                      Caused by bleeding in the brain due to ruptured blood
                      vessels. Often results from high blood pressure,
                      aneurysms, or arteriovenous malformations (AVMs).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      {/* end about section */}
      {/* doctor section */}
      <section
        className="doctor_section layout_padding"
        style={{
          background: "linear-gradient(135deg, #0668f1 0%, #1e40af 100%)",
          color: "#fff",
          padding: "80px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated Background Elements */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "5%",
            width: "100px",
            height: "150px",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "50%",
            filter: "blur(40px)",
            animation: "float 6s ease-in-out infinite",
          }}
        ></div>
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            right: "10%",
            width: "200px",
            height: "px",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "50%",
            filter: "blur(50px)",
            animation: "float 8s ease-in-out infinite reverse",
          }}
        ></div>

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          {/* Enhanced Header */}
          <div
            className="heading_container heading_center"
            style={{ marginBottom: "40px" }}
          >
            {/* Icon Badge */}
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "rgba(255,255,255,0.2)",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <i
                className="fa fa-user-md"
                style={{
                  fontSize: "36px",
                  color: "#fff",
                }}
              ></i>
            </div>

            <h7
              style={{
                color: "#fff",
                fontSize: "35px",
                fontWeight: "600",
                marginBottom: "16px",
                textShadow: "0 2px 4px rgba(0,0,0,0.1)",
              }}
            >
              Our Stroke Specialists
            </h7>

            {/* Decorative Line */}
            <div
              style={{
                width: "100px",
                height: "4px",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.8) 0%, #fff 50%, rgba(255,255,255,0.8) 100%)",
                margin: "0 auto 24px",
                borderRadius: "2px",
              }}
            ></div>
            <p
              className="col-md-10 mx-auto px-0"
              style={{
                color: "#e0e7ff",
                fontSize: "16px",
                lineHeight: "1.7",
                fontWeight: "300",
              }}
            >
              Meet our team of neurologists, emergency physicians, and
              rehabilitation experts dedicated to providing the best care for
              brain stroke patients.
            </p>
          </div>

          {/* Enhanced Carousel */}
          <div
            id="doctorCarousel"
            className="carousel slide"
            data-ride="carousel"
            style={{ marginBottom: "30px" }}
          >
            <div className="carousel-inner">
              {doctors.length > 0 ? (
                doctors.map((doc, index) => (
                  <div
                    key={doc.doctor_id}
                    className={`carousel-item ${index === 0 ? "active" : ""}`}
                  >
                    <div className="row">
                      <div className="col-md-6 col-lg-5 mx-auto">
                        <div
                          className="box"
                          style={{
                            background: "#fff",
                            color: "#000",
                            borderRadius: "24px",
                            padding: "0",
                            textAlign: "center",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                            overflow: "hidden",
                            transform: "scale(1)",
                            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform =
                              "scale(1.02) translateY(-8px)";
                            e.currentTarget.style.boxShadow =
                              "0 25px 80px rgba(0,0,0,0.2)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform =
                              "scale(1) translateY(0)";
                            e.currentTarget.style.boxShadow =
                              "0 20px 60px rgba(0,0,0,0.15)";
                          }}
                        >
                          {/* Header Gradient */}
                          <div
                            style={{
                              height: "90px",
                              background:
                                "linear-gradient(135deg, #0668f1 0%, #3b82f6 100%)",
                              position: "relative",
                              overflow: "hidden",
                            }}
                          >
                            {/* Decorative Pattern */}
                            <div
                              style={{
                                position: "absolute",
                                top: "-50px",
                                right: "-50px",
                                width: "150px",
                                height: "150px",
                                background: "rgba(255,255,255,0.1)",
                                borderRadius: "50%",
                                filter: "blur(30px)",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "-30px",
                                left: "-30px",
                                width: "50px",
                                height: "50px",
                                background: "rgba(255,255,255,0.08)",
                                borderRadius: "50%",
                                filter: "blur(20px)",
                              }}
                            ></div>
                          </div>

                          {/* Doctor Image with Enhanced Styling */}
                          <div
                            className="img-box"
                            style={{
                              position: "relative",
                              marginTop: "-60px",
                              marginBottom: "20px",
                            }}
                          >
                            <div
                              style={{
                                width: "120px",
                                height: "120px",
                                margin: "0 auto",
                                position: "relative",
                              }}
                            >
                              {/* Gradient Ring */}
                              <div
                                style={{
                                  position: "absolute",
                                  inset: "-4px",
                                  background:
                                    "linear-gradient(135deg, #0668f1, #3b82f6, #0668f1)",
                                  borderRadius: "50%",
                                  padding: "4px",
                                }}
                              >
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    borderRadius: "50%",
                                    background: "#fff",
                                    padding: "4px",
                                  }}
                                >
                                  <img
                                    src={`http://localhost:5000${doc.image}`}
                                    alt={doc.name}
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                      borderRadius: "50%",
                                      objectFit: "cover",
                                      border: "2px solid #fff",
                                    }}
                                    onError={(e) => {
                                      e.target.src = "/api/placeholder/120/120";
                                    }}
                                  />
                                </div>
                              </div>

                              {/* Online Status Indicator */}
                              <div
                                style={{
                                  position: "absolute",
                                  bottom: "8px",
                                  right: "8px",
                                  width: "24px",
                                  height: "24px",
                                  background: "#10b981",
                                  borderRadius: "50%",
                                  border: "3px solid #fff",
                                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                                }}
                              ></div>
                            </div>
                          </div>

                          {/* Doctor Details with Enhanced Layout */}
                          <div
                            className="detail-box"
                            style={{ padding: "0 30px 30px" }}
                          >
                            <h5
                              style={{
                                color: "#0668f1ff",
                                fontSize: "24px",
                                fontWeight: "600",
                                marginBottom: "8px",
                                letterSpacing: "-0.5px",
                              }}
                            >
                              {doc.name}
                            </h5>

                            <p
                              style={{
                                color: "#6b7280",
                                fontSize: "16px",
                                fontWeight: "500",
                                marginBottom: "20px",
                                lineHeight: "1.5",
                              }}
                            >
                              {doc.specialization}
                            </p>

                            {/* Info Cards */}
                            <div
                              style={{
                                background: "#f8fafc",
                                borderRadius: "16px",
                                padding: "15px",
                                marginBottom: "20px",
                                border: "1px solid #e2e8f0",
                              }}
                            >
                              {/* Contact Info */}
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: "12px",
                                  marginBottom: doc.experience ? "16px" : "0",
                                }}
                              >
                                <div
                                  style={{
                                    width: "32px",
                                    height: "32px",
                                    background: "#0668f1",
                                    borderRadius: "8px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  <i
                                    className="fa fa-phone"
                                    style={{
                                      color: "#fff",
                                      fontSize: "14px",
                                    }}
                                  ></i>
                                </div>
                                <span
                                  style={{
                                    color: "#374151",
                                    fontWeight: "600",
                                    fontSize: "14px",
                                    fontFamily: "monospace",
                                    width: "10",
                                  }}
                                >
                                  {doc.contact}
                                </span>
                              </div>

                              {/* Experience (if available) */}
                              {doc.experience && (
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "12px",
                                    paddingTop: "16px",
                                    borderTop: "1px solid #e2e8f0",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "32px",
                                      height: "32px",
                                      background: "#10b981",
                                      borderRadius: "8px",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <i
                                      className="fa fa-award"
                                      style={{
                                        color: "#fff",
                                        fontSize: "14px",
                                      }}
                                    ></i>
                                  </div>
                                  <span
                                    style={{
                                      color: "#374151",
                                      fontWeight: "600",
                                      fontSize: "14px",
                                    }}
                                  >
                                    {doc.experience}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="carousel-item active">
                  <div className="text-center">
                    <div
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        borderRadius: "16px",
                        padding: "40px",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.2)",
                      }}
                    >
                      <i
                        className="fa fa-user-md"
                        style={{
                          fontSize: "48px",
                          color: "rgba(255,255,255,0.6)",
                          marginBottom: "16px",
                        }}
                      ></i>
                      <p
                        style={{
                          color: "#e0e7ff",
                          fontSize: "18px",
                          margin: "0",
                        }}
                      >
                        No doctors found.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Enhanced Carousel Controls */}
            {doctors.length > 1 && (
              <div className="carousel_btn-container">
                <a
                  className="carousel-control-prev"
                  href="#doctorCarousel"
                  role="button"
                  data-slide="prev"
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "50%",
                    width: "50px",
                    height: "50px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(255,255,255,0.3)";
                    e.target.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(255,255,255,0.2)";
                    e.target.style.transform = "scale(1)";
                  }}
                >
                  <i
                    className="fa fa-chevron-left"
                    style={{
                      color: "#fff",
                      fontSize: "18px",
                    }}
                  ></i>
                </a>
                <a
                  className="carousel-control-next"
                  href="#doctorCarousel"
                  role="button"
                  data-slide="next"
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "50%",
                    width: "50px",
                    height: "50px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(255,255,255,0.3)";
                    e.target.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(255,255,255,0.2)";
                    e.target.style.transform = "scale(1)";
                  }}
                >
                  <i
                    className="fa fa-chevron-right"
                    style={{
                      color: "#fff",
                      fontSize: "18px",
                    }}
                  ></i>
                </a>
              </div>
            )}
          </div>

          {/* Enhanced View All Button */}
          <div className="btn-box d-flex justify-content-center mt-4">
            <a
              href="/viewdoctor"
              style={{
                background: "rgba(255,255,255,0.95)",
                color: "#0668f1",
                padding: "16px 32px",
                borderRadius: "50px",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "16px",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                border: "2px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#ffffff";
                e.target.style.transform = "translateY(-2px) scale(1.05)";
                e.target.style.boxShadow = "0 12px 48px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255,255,255,0.95)";
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow = "0 8px 32px rgba(0,0,0,0.1)";
              }}
            >
              View All Specialists
              <i
                className="fa fa-arrow-right"
                style={{
                  fontSize: "14px",
                  transition: "transform 0.3s ease",
                }}
              ></i>
            </a>
          </div>
        </div>

        {/* CSS Animations */}
        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(5deg);
            }
          }

          .carousel-control-prev:hover i,
          .carousel-control-next:hover i {
            transform: scale(1.2);
          }

          .btn-box a:hover i {
            transform: translateX(4px);
          }
        `}</style>
      </section>
      <section style={{ padding: "40px 0" }}>
        <div
          style={{
            background: "#fff5f5", // very light red background
            border: "1px solid #fca5a5", // light red border
            borderRadius: "12px",
            padding: "30px",
            maxWidth: "1100px", // wider
            margin: "0 auto",
          }}
        >
          {/* Header with icon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <i
              className="fa fa-exclamation-triangle"
              style={{
                fontSize: "24px",
                color: "#ef4444",
                marginRight: "12px",
              }}
            ></i>
            <h4 style={{ color: "#ef4444", margin: 0, fontWeight: "700" }}>
              Emergency Medical Notice
            </h4>
          </div>

          {/* Important message */}
          <p
            style={{
              color: "#ef4444",
              fontWeight: "600",
              marginBottom: "12px",
            }}
          >
            Stroke is a medical emergency that requires immediate attention.
          </p>

          {/* Supporting text */}
          <p style={{ color: "#374151", marginBottom: "0" }}>
            If you or someone around you shows sudden signs of stroke such as
            weakness on one side, trouble speaking, loss of balance, or severe
            headache, seek medical help without delay. Quick diagnosis and
            treatment are critical to reduce brain damage and improve recovery
            chances.
          </p>
        </div>
      </section>
      <br />
      <DoctorFooter />
      {/* footer section */}
      {/* jQery */}
      {/* popper js */}
      {/* bootstrap js */}
      {/* owl slider */}
      {/* custom js */}
      {/* Google Map */}
    </div>
  );
}
export default DoctorHome;
