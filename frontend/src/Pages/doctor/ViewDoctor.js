import React, { useEffect, useState } from "react";
import axios from "axios";
import DoctorFooter from "../../Component/DoctorFooter";
import DoctorHeader from "../../Component/DoctorHeader";

const ViewDoctor = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error("Error fetching doctors", err));
  }, []);

  return (
    <>
      <DoctorHeader />
       <section style={{ backgroundColor: "#fff", padding: "40px 0" }}>
        <div
          style={{ maxWidth: "1100px", margin: "auto", textAlign: "center" }}
        >
          <div style={{ textAlign: "center", marginBottom: "10px" }}>
            <i
              className="fa fa-user-md"
              style={{
                fontSize: "40px",
                color: "#0668f1",
                marginBottom: "10px",
              }}
            ></i>
            <h2 style={{ color: "#060303ff", fontWeight: "bold", margin: 0 }}>
              OUR DOCTORS
            </h2>
          </div>
          <p style={{ color: "#060303ff", marginBottom: "40px" }}>
            Meet our experienced and friendly medical professionals ready to
            help you.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "30px",
            }}
          >
            {doctors.map((doc) => (
              <div
                key={doc.doctor_id}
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
                  e.currentTarget.style.transform = "scale(1) translateY(0)";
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

                {/* Doctor Image */}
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

                {/* Doctor Details */}
                <div className="detail-box" style={{ padding: "0 30px 30px" }}>
                  <h5
                    style={{
                      color: "#0668f1ff",
                      fontSize: "22px",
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

                  {/* Info Card */}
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
            ))}
          </div>
        </div>
      </section>
      <DoctorFooter />
    </>
  );
};

export default ViewDoctor;
