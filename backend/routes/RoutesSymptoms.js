const express = require("express");
const db = require("../db");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// Setup Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "uploads")); // absolute path to the same folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/symptoms-register", upload.single("image"), (req, res) => {
  const { doctor_id, patient_id, description } = req.body; // doctor_id here is actually doctors.id
  const image = req.file ? req.file.filename : null;

  if (!doctor_id || !patient_id || !description) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  // Step 1: Get doctor.user_id based on doctors.id
  const getDoctorUserIdQuery = "SELECT user_id FROM doctors WHERE id = ?";
  db.query(getDoctorUserIdQuery, [doctor_id], (err, result) => {
    if (err) {
      console.error("Error fetching doctor user_id:", err);
      return res.status(500).send(err);
    }

    if (result.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Doctor not found" });
    }

    const doctorUserId = result[0].user_id;

    // Step 2: Insert into symptoms using doctorUserId
    const insertSymptomQuery = `
      INSERT INTO symptoms (doctor_id, patient_id, description, image)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      insertSymptomQuery,
      [doctorUserId, patient_id, description, image],
      (err, insertResult) => {
        if (err) {
          console.error("Database insert error:", err);
          return res.status(500).send(err);
        }
        res.json({ success: true, message: "Symptom added successfully" });
      }
    );
  });
});

router.get("/symptoms", (req, res) => {
  const sql = `
    SELECT 
      s.id, 
      s.description, 
      s.image, 
      s.status,
      u_patient.name AS patient_name,
      u_doctor.name AS doctor_name
    FROM symptoms s
    INNER JOIN users u_patient ON s.patient_id = u_patient.id
    LEFT JOIN users u_doctor ON s.doctor_id = u_doctor.id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send(err);
    }
    res.json(results);
  });
});

// Get symptoms for a specific patient
router.get("/symptoms/patient/:id", (req, res) => {
  const patientId = req.params.id;

  const sql = `
    SELECT 
      s.id,
      s.description,
      s.image,
      s.status,
      s.created_at,
      s.updated_at,
      u_patient.name AS patient_name,
      u_doctor.name AS doctor_name
    FROM symptoms s
    INNER JOIN users u_patient ON s.patient_id = u_patient.id
    LEFT JOIN users u_doctor ON s.doctor_id = u_doctor.id
    WHERE s.patient_id = ?
  `;

  db.query(sql, [patientId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send("Server error");
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "No symptoms found" });
    }
    res.json(results);
  });
});

// Get symptoms for a specific doctor
router.get("/symptoms/doctor/:id", (req, res) => {
  const doctorId = req.params.id;

  const sql = `
    SELECT 
      s.id,
      s.patient_id,
      s.doctor_id,
      s.description,
      s.image,
      s.status,
      s.created_at,
      s.updated_at,
      u_patient.name   AS patient_name,
      u_patient.email  AS patient_email,
      p.age            AS patient_age,
      p.gender         AS patient_gender,
      u_doctor.name    AS doctor_name
    FROM symptoms s
    JOIN users u_patient        ON u_patient.id = s.patient_id
    LEFT JOIN patients p        ON p.user_id     = u_patient.id
    LEFT JOIN users u_doctor    ON u_doctor.id   = s.doctor_id
    WHERE s.doctor_id = ?
    ORDER BY s.created_at DESC
  `;

  db.query(sql, [doctorId], (err, results) => {
    if (err) {
      console.error("Error fetching symptoms for doctor:", err);
      return res.status(500).send("Server error");
    }
    res.json(results);
  });
});

// Search symptoms by patient name, doctor name, or description
router.get("/symptoms/search", (req, res) => {
  const { query } = req.query;

  if (!query || query.trim() === "") {
    return res.status(400).json({ error: "Search query is required" });
  }

  const sql = `
    SELECT s.id, 
           u1.name AS patient_name, 
           u2.name AS doctor_name, 
           s.description, 
           s.image, 
           s.status
    FROM symptoms s
    JOIN patients p ON s.patient_id = p.user_id
    JOIN users u1 ON p.user_id = u1.id
    JOIN users u2 ON s.doctor_id = u2.id
    WHERE u1.name LIKE ? 
       OR u2.name LIKE ? 
       OR s.description LIKE ?
  `;

  const searchValue = `%${query}%`;

  db.query(sql, [searchValue, searchValue, searchValue], (err, results) => {
    if (err) {
      console.error("Error searching symptoms:", err);
      return res.status(500).send(err);
    }
    res.json(results);
  });
});

router.get("/symptoms/status", (req, res) => {
  const { status } = req.query;

  let sql = `
    SELECT s.id, u1.name AS doctor_name, u2.name AS patient_name,
           s.description, s.image, s.status
    FROM symptoms s
    JOIN doctors d ON s.doctor_id = d.user_id
    JOIN users u1 ON d.user_id = u1.id
    JOIN users u2 ON s.patient_id = u2.id
  `;
  const params = [];

  if (status && status.trim() !== "") {
    sql += " WHERE s.status = ?";
    params.push(status);
  }

  sql += " ORDER BY s.created_at DESC";

  db.query(sql, params, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// GET symptoms count for current month
router.get("/symptoms/monthly-count", (req, res) => {
  const sql = `
    SELECT COUNT(*) AS count
    FROM symptoms
    WHERE MONTH(created_at) = MONTH(CURRENT_DATE())
      AND YEAR(created_at) = YEAR(CURRENT_DATE())
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching monthly symptoms count:", err);
      return res.status(500).send(err);
    }
    res.json({ count: result[0].count });
  });
});

// UPDATE only status column for symptom
router.put("/symptoms/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  // Check allowed values
  const allowedStatuses = ["verified", "unverified", "pending"];
  if (!allowedStatuses.includes(status)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid status value" });
  }

  const sql = "UPDATE symptoms SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err) => {
    if (err) {
      console.error("Error updating status:", err);
      return res.status(500).send(err);
    }
    res.json({ success: true, message: "Status updated successfully" });
  });
});

// DELETE symptom by ID
router.delete("/symptoms/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM symptoms WHERE id = ?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Symptom deleted successfully");
  });
});

module.exports = router;
