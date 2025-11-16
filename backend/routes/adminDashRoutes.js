// routes/admin.js
const express = require("express");
const router = express.Router();
const db = require("../db"); // Adjust path if needed

// GET admin stats
router.get("/stats", (req, res) => {
  const queries = {
    totalPatients: "SELECT COUNT(*) AS count FROM patients",
    activeDoctors: "SELECT COUNT(*) AS count FROM doctors", // adjust if you have status filtering
    symptomsRecorded: "SELECT COUNT(*) AS count FROM symptoms",
  };

  let results = {
    totalPatients: 0,
    activeDoctors: 0,
    symptomsRecorded: 0,
  };

  db.query(queries.totalPatients, (err, patientRes) => {
    if (err)
      return res.status(500).json({ error: "Error fetching patients count" });
    results.totalPatients = patientRes[0]?.count || 0;

    db.query(queries.activeDoctors, (err, doctorRes) => {
      if (err)
        return res.status(500).json({ error: "Error fetching doctors count" });
      results.activeDoctors = doctorRes[0]?.count || 0;

      db.query(queries.symptomsRecorded, (err, symptomRes) => {
        if (err)
          return res
            .status(500)
            .json({ error: "Error fetching symptoms count" });
        results.symptomsRecorded = symptomRes[0]?.count || 0;

        // Send all results
        res.json(results);
      });
    });
  });
});

// Get recent patient registrations
router.get("/recent-patients", (req, res) => {
  const sql = `
      SELECT id, name, created_at 
      FROM users 
      WHERE role = 'Patient' 
      ORDER BY created_at DESC 
      LIMIT 3
    `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Get recent doctor registrations
router.get("/recent-doctors", (req, res) => {
  const sql = `
      SELECT id, name, created_at 
      FROM users 
      WHERE role = 'Doctor' 
      ORDER BY created_at DESC 
      LIMIT 3
    `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Get recent symptom reports (with patient + doctor names)
router.get("/recent-symptoms", (req, res) => {
  const sql = `
      SELECT s.id, s.description, s.created_at,
            p.name AS patient_name,
            d.name AS doctor_name
      FROM symptoms s
      JOIN users p ON s.patient_id = p.id
      JOIN users d ON s.doctor_id = d.id
      ORDER BY s.created_at DESC
      LIMIT 3
    `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

router.get("/percentage", async (req, res) => {
  try {
    const [[currPatients]] = await db.promise().query(`
      SELECT COUNT(*) AS count
      FROM patients
      WHERE YEAR(created_at) = YEAR(CURRENT_DATE())
        AND MONTH(created_at) = MONTH(CURRENT_DATE())
    `);
    const [[prevPatients]] = await db.promise().query(`
      SELECT COUNT(*) AS count
      FROM patients
      WHERE YEAR(created_at) = YEAR(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
        AND MONTH(created_at) = MONTH(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
    `);

    const [[currDoctors]] = await db.promise().query(`
      SELECT COUNT(*) AS count
      FROM doctors
      WHERE YEAR(created_at) = YEAR(CURRENT_DATE())
      AND MONTH(created_at) = MONTH(CURRENT_DATE())
    `);
    const [[prevDoctors]] = await db.promise().query(`
      SELECT COUNT(*) AS count
      FROM doctors
      WHERE YEAR(created_at) = YEAR(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
      AND MONTH(created_at) = MONTH(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
    `);

    const [[currSymptoms]] = await db.promise().query(`
      SELECT COUNT(*) AS count
      FROM symptoms
      WHERE YEAR(created_at) = YEAR(CURRENT_DATE())
        AND MONTH(created_at) = MONTH(CURRENT_DATE())
    `);
    const [[prevSymptoms]] = await db.promise().query(`
      SELECT COUNT(*) AS count
      FROM symptoms
      WHERE YEAR(created_at) = YEAR(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
        AND MONTH(created_at) = MONTH(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
    `);

    const getChange = (current, previous) => {
      if (!previous) return "+0%";
      const diff = ((current - previous) / previous) * 100;
      return `${diff >= 0 ? "+" : ""}${diff.toFixed(1)}%`;
    };

    res.json({
      // you can also include counts here if you like
      patientsChange: getChange(currPatients.count, prevPatients.count),
      doctorsChange: getChange(currDoctors.count, prevDoctors.count),
      symptomsChange: getChange(currSymptoms.count, prevSymptoms.count),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching stats" });
  }
});

// ✅ Change Password (no bcrypt, plain text only)
router.post("/change-password", async (req, res) => {
  const { userId, currentPassword, newPassword } = req.body;

  if (!userId || !currentPassword || !newPassword) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // 1️⃣ Get user from DB
    const [user] = await new Promise((resolve, reject) => {
      db.query("SELECT * FROM users WHERE id = ?", [userId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2️⃣ Compare current password directly (no bcrypt)
    if (currentPassword !== user.password) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    // 3️⃣ Update password directly
    await new Promise((resolve, reject) => {
      db.query(
        "UPDATE users SET password = ? WHERE id = ?",
        [newPassword, userId],
        (err) => {
          if (err) reject(err);
          else resolve();
        }
      );
    });

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Error updating password:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
