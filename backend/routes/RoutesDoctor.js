const express = require("express");
const db = require("../db");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/doctors/"); // Create this folder if it doesn’t exist
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// ----------------- GET DOCTORS -----------------
router.get("/doctors", (req, res) => {
  const sql = `
    SELECT 
      d.id AS doctor_id, 
      d.user_id, 
      u.name, 
      u.email, 
      u.role, 
      u.created_at,
      d.specialization,
      d.contact,
      CONCAT('/uploads/doctors/', d.image) AS image
    FROM users u
    INNER JOIN doctors d ON u.id = d.user_id
    WHERE u.role = 'Doctor'`;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Search doctors by name, email, or contact
router.get("/doctors/search", (req, res) => {
  const { query } = req.query; // text from frontend

  if (!query || query.trim() === "") {
    return res.status(400).json({ error: "Search query is required" });
  }

  const sql = `
    SELECT d.id as doctor_id, u.name, u.email, d.specialization, d.contact, d.image
    FROM doctors d
    JOIN users u ON d.user_id = u.id
    WHERE u.name LIKE ? OR u.email LIKE ? OR d.contact LIKE ?
  `;

  const searchValue = `%${query}%`;

  db.query(sql, [searchValue, searchValue, searchValue], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// GET doctors count for current month
router.get("/doctors/monthly-count", (req, res) => {
  const sql = `
    SELECT COUNT(*) AS count
    FROM doctors
    WHERE MONTH(created_at) = MONTH(CURRENT_DATE())
      AND YEAR(created_at) = YEAR(CURRENT_DATE())
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ count: result[0].count });
  });
});

router.delete("/doctors/:id", (req, res) => {
  const { id } = req.params;

  // Step 1: Find the linked user_id
  const findUserSql = `SELECT user_id FROM doctors WHERE id = ?`;
  db.query(findUserSql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error", details: err });
    if (result.length === 0) {
      return res.status(404).json({ error: "Doctor record not found" });
    }

    const userId = result[0].user_id;

    // Step 2: Delete doctor first
    const doctorSql = `DELETE FROM doctors WHERE id = ?`;
    db.query(doctorSql, [id], (err) => {
      if (err) return res.status(500).json({ error: "Database error", details: err });

      // Step 3: Delete linked user
      const userSql = `DELETE FROM users WHERE id = ?`;
      db.query(userSql, [userId], (err) => {
        if (err) return res.status(500).json({ error: "Database error", details: err });

        res.json({ message: "Doctor and associated user deleted successfully" });
      });
    });
  });
});

// ----------------- UPDATE DOCTOR -----------------
router.put("/doctors/:id", upload.single("image"), (req, res) => {
  const { id } = req.params;
  const { name, email, specialization, contact } = req.body;
  const image = req.file ? req.file.filename : null;

  // ✅ Step 0: Get user_id from doctors table
  const getUserIdQuery = "SELECT user_id FROM doctors WHERE id = ?";
  db.query(getUserIdQuery, [id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0) return res.status(404).send("Doctor not found");

    const userId = result[0].user_id;

    // ✅ Step 1: Check if contact already exists (exclude current doctor)
    const checkContactSql = `
      SELECT d.contact 
      FROM doctors d
      WHERE d.contact = ? AND d.id != ?

      UNION

      SELECT p.contact
      FROM patients p
      WHERE p.contact = ?
    `;

    db.query(checkContactSql, [contact, id, contact], (err2, results) => {
      if (err2) return res.status(500).send({ error: "Database error" });

      if (results.length > 0) {
        if (results.some((r) => r.contact === contact)) {
          return res.status(400).send({ error: "Contact already exists" });
        }
      }

      // ✅ Step 2: Update users table
      const updateUserQuery =
        "UPDATE users SET name = ?, email = ? WHERE id = ?";
      db.query(updateUserQuery, [name, email, userId], (err3) => {
        if (err3) return res.status(500).send(err3);

        // ✅ Step 3: Update doctors table (conditionally update image)
        let updateDoctorQuery, values;
        if (image) {
          updateDoctorQuery =
            "UPDATE doctors SET specialization = ?, contact = ?, image = ? WHERE id = ?";
          values = [specialization || null, contact || null, image, id];
        } else {
          updateDoctorQuery =
            "UPDATE doctors SET specialization = ?, contact = ? WHERE id = ?";
          values = [specialization || null, contact || null, id];
        }

        db.query(updateDoctorQuery, values, (err4) => {
          if (err4) return res.status(500).send(err4);

          res.send("Doctor and related user updated successfully");
        });
      });
    });
  });
});

// ----------------- ADD DOCTOR -----------------
router.post("/doctor-register", upload.single("image"), (req, res) => {
  const { name, email, password, specialization, contact } = req.body;
  const image = req.file ? req.file.filename : null;

  // ✅ Step 1: Check if email or contact already exists (in patients OR doctors)
  const checkSql = `
    SELECT u.email, p.contact
    FROM users u
    INNER JOIN patients p ON u.id = p.user_id
    WHERE u.email = ? OR p.contact = ?

    UNION

    SELECT u.email, d.contact
    FROM users u
    INNER JOIN doctors d ON u.id = d.user_id
    WHERE u.email = ? OR d.contact = ?
  `;

  db.query(checkSql, [email, contact, email, contact], (err, results) => {
    if (err) return res.status(500).send({ error: "Database error" });

    if (results.length > 0) {
      if (results.some((r) => r.email === email)) {
        return res.status(400).send({ error: "Email already exists" });
      }
      if (results.some((r) => r.contact === contact)) {
        return res.status(400).send({ error: "Contact already exists" });
      }
    }

    // ✅ Step 2: Insert into users table
    const sqlUser =
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
    db.query(sqlUser, [name, email, password, "Doctor"], (err, result) => {
      if (err) return res.status(500).send({ error: "Database error" });

      const userId = result.insertId;

      // ✅ Step 3: Insert into doctors table
      const sqlDoctor =
        "INSERT INTO doctors (user_id, specialization, contact, image) VALUES (?, ?, ?, ?)";
      db.query(sqlDoctor, [userId, specialization, contact, image], (err2) => {
        if (err2) return res.status(500).send({ error: "Database error" });
        res.send({ message: "Doctor Registration successful" });
      });
    });
  });
});

module.exports = router;
