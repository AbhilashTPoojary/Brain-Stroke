const express = require("express");
const db = require("../db");
const router = express.Router();

// ----------------- REGISTER -----------------
// Register
router.post("/register", (req, res) => {
  const { name, email, password, age, gender, contact, address } = req.body;

  // Step 1: Check if email or contact already exists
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

    // Step 2: Insert into users table
    const sqlUser =
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
    db.query(sqlUser, [name, email, password, "Patient"], (err, result) => {
      if (err) return res.status(500).send({ error: "Database error" });

      const userId = result.insertId;

      // Step 3: Insert into patients table
      const sqlPatient =
        "INSERT INTO patients (user_id, age, gender, contact, address) VALUES (?, ?, ?, ?, ?)";
      db.query(sqlPatient, [userId, age, gender, contact, address], (err) => {
        if (err) return res.status(500).send({ error: "Database error" });
        res.send({ message: "Registration successful" });
      });
    });
  });
});

// ----------------- LOGIN -----------------
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Step 1: Check if email exists
  const checkEmailSql = "SELECT * FROM users WHERE email = ?";
  db.query(checkEmailSql, [email], (err, emailResult) => {
    if (err) return res.status(500).send(err);

    if (emailResult.length === 0) {
      // Email not found
      return res
        .status(401)
        .json({ success: false, message: "Incorrect email" });
    }

    // Step 2: Check if password matches for the found email
    const checkPasswordSql =
      "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(checkPasswordSql, [email, password], (err, passResult) => {
      if (err) return res.status(500).send(err);

      if (passResult.length === 0) {
        // Email correct but password wrong
        return res
          .status(401)
          .json({ success: false, message: "Incorrect password" });
      }

      // Step 3: Login success
      res.json({
        success: true,
        role: passResult[0].role,
        id: passResult[0].id,
        name: passResult[0].name,
        email: passResult[0].email,
      });
    });
  });
});

// ----------------- CHANGE PASSWORD (ADMIN) -----------------
router.post("/change-password", (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const sql = 'SELECT * FROM users WHERE role = "admin"';
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send("Error occurred");

    const user = result[0];
    if (user) {
      if (user.password === currentPassword) {
        const updateSql = "UPDATE users SET password = ? WHERE id = ?";
        db.query(updateSql, [newPassword, user.id], (err2) => {
          if (err2) return res.status(500).send("Failed to update password");
          res.json({ success: true });
        });
      } else {
        res.status(401).send("Incorrect current password");
      }
    } else {
      res.status(404).send("User not found");
    }
  });
});

// ----------------- CHANGE PASSWORD (USER) -----------------
router.post("/change-password-user", (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const sql = 'SELECT * FROM users WHERE role = "user"';
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send("Error occurred");

    const user = result[0];
    if (user) {
      if (user.password === currentPassword) {
        const updateSql = "UPDATE users SET password = ? WHERE id = ?";
        db.query(updateSql, [newPassword, user.id], (err2) => {
          if (err2) return res.status(500).send("Failed to update password");
          res.json({ success: true });
        });
      } else {
        res.status(401).send("Incorrect current password");
      }
    } else {
      res.status(404).send("User not found");
    }
  });
});

// ----------------- GET USERS -----------------
router.get("/patients", (req, res) => {
  const sql = `
    SELECT 
      p.id, 
      u.name, 
      u.email, 
      u.role, 
      u.created_at,
      p.age,
      p.gender,
      p.address,
      p.contact
    FROM users u
    INNER JOIN patients p ON u.id = p.user_id
    WHERE u.role = 'Patient'`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Search patients by name, email, or contact
router.get("/patients/search", (req, res) => {
  const { query } = req.query; // search text from frontend

  if (!query || query.trim() === "") {
    return res.status(400).json({ error: "Search query is required" });
  }

  const sql = `
    SELECT p.id, u.name, u.email, p.age, p.gender, p.contact, p.address
    FROM patients p
    JOIN users u ON p.user_id = u.id
    WHERE u.name LIKE ? OR u.email LIKE ? OR p.contact LIKE ?
  `;

  const searchValue = `%${query}%`;

  db.query(sql, [searchValue, searchValue, searchValue], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

router.get("/patients/monthly-count", (req, res) => {
  const sql = `
    SELECT COUNT(*) AS count
    FROM patients p
    INNER JOIN users u ON p.user_id = u.id
    WHERE u.role = 'Patient'
      AND YEAR(u.created_at) = YEAR(CURDATE())
      AND MONTH(u.created_at) = MONTH(CURDATE())
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching monthly patients count:", err);
      return res.status(500).send(err);
    }
    res.json({ count: result[0].count });
  });
});

// Delete Patient & User
router.delete("/patients/:id", (req, res) => {
  const { id } = req.params;

  // First get the user_id linked to this patient
  const getUserIdQuery = "SELECT user_id FROM patients WHERE id = ?";
  db.query(getUserIdQuery, [id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0) return res.status(404).send("Patient not found");

    const userId = result[0].user_id;

    // Delete from patients table
    const deletePatientQuery = "DELETE FROM patients WHERE id = ?";
    db.query(deletePatientQuery, [id], (err2) => {
      if (err2) return res.status(500).send(err2);

      // Delete from users table
      const deleteUserQuery = "DELETE FROM users WHERE id = ?";
      db.query(deleteUserQuery, [userId], (err3) => {
        if (err3) return res.status(500).send(err3);

        res.send("Patient and related user deleted successfully");
      });
    });
  });
});

// Update Patient & User
router.put("/patients/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, role, age, gender, contact, address } = req.body;

  // First get the user_id from patients table
  const getUserIdQuery = "SELECT user_id FROM patients WHERE id = ?";
  db.query(getUserIdQuery, [id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0) return res.status(404).send("Patient not found");

    const userId = result[0].user_id;

    // ✅ Step 1: Check if contact already exists (exclude current patient)
    const checkContactSql = `
      SELECT p.contact 
      FROM patients p
      WHERE p.contact = ? AND p.id != ?

      UNION

      SELECT d.contact
      FROM doctors d
      WHERE d.contact = ?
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
        "UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?";
      db.query(updateUserQuery, [name, email, role, userId], (err3) => {
        if (err3) return res.status(500).send(err3);

        // ✅ Step 3: Update patients table
        const updatePatientQuery =
          "UPDATE patients SET age = ?, gender = ?, contact = ?, address = ? WHERE id = ?";
        db.query(
          updatePatientQuery,
          [age, gender, contact, address, id],
          (err4) => {
            if (err4) return res.status(500).send(err4);

            res.send("Patient and related user updated successfully");
          }
        );
      });
    });
  });
});

module.exports = router;
