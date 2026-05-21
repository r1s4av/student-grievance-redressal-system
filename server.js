const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ================= DATABASE CONNECTION ================= */

const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "Mokshi@2016",   
    database: "snehil_project"

});

db.connect(err => {

    if (err) {

        console.error(
            "Database connection failed:",
            err
        );

    } 
    else {

        console.log(
            "MySQL Connected"
        );

    }

});

/* ================= DATETIME FORMATTER ================= */

function formatDateTime(val) {
    if (!val) return "";
    const d = new Date(val);
    const day   = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year  = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, "0");
    const mins  = String(d.getMinutes()).padStart(2, "0");
    return `${day}-${month}-${year} ${hours}:${mins}`;
}

/* ================= TEST ROUTE ================= */

app.get("/", (req, res) => {

    res.send(
        "Backend API is running"
    );

});


/* ================= LOGIN ================= */

app.post("/login", (req, res) => {

    const {
        email,
        password,
        role
    } = req.body;

    if (
        !email ||
        !password ||
        !role
    ) {

        return res
        .status(400)
        .json({
            message:
            "All fields required"
        });

    }

    let table = "";

    if (role === "student") {

        table = "student";

    }

    else if (role === "admin") {

        table = "administrator";

    }

    else {

        return res
        .status(400)
        .json({
            message:
            "Invalid role"
        });

    }

    const sql =
        `SELECT * FROM ${table}
         WHERE email=? AND password=?`;

    db.query(

        sql,

        [
            email,
            password
        ],

        (err, result) => {

            if (err) {

                console.error(err);

                return res
                .status(500)
                .json({
                    message:
                    "Database error"
                });

            }

            if (result.length > 0) {

                return res.json({

                    role: role,

                    user: result[0]

                });

            }

            else {

                return res
                .status(401)
                .json({

                    message:
                    "Invalid email or password"

                });

            }

        }
    );

});


/* ================= ADD COMPLAINT ================= */

app.post("/addComplaint", (req, res) => {

    const {

        description,
        category,
        student_id,
        dept_id

    } = req.body;

    if (

        !description ||
        !category ||
        !student_id ||
        !dept_id

    ) {

        return res
        .status(400)
        .json({
            message:
            "All fields required"
        });

    }

    const sql = `

        INSERT INTO complaint
        (
            description,
            date,
            status,
            category,
            student_id,
            dept_id,
            admin_id
        )

        VALUES
        (
            ?,
            NOW(),
            'Pending',
            ?,
            ?,
            ?,
            NULL
        )

    `;

    db.query(

        sql,

        [

            description,
            category,
            student_id,
            dept_id

        ],

        (err) => {

            if (err) {

                console.error(err);

                return res
                .status(500)
                .json({
                    message:
                    "Unable to add complaint"
                });

            }

            res.json({

                message:
                "Complaint Added"

            });

        }

    );

});


/* ================= STUDENT VIEW ================= */

app.get("/student/:id", (req, res) => {

    const student_id =
        req.params.id;

    const sql =

        `SELECT *
         FROM complaint
         WHERE student_id=?
         ORDER BY complaint_id DESC`;

    db.query(

        sql,

        [student_id],

        (err, result) => {

            if (err) {

                console.error(err);

                return res
                .status(500)
                .json([]);

            }

            const formatted = result.map(row => ({
                ...row,
                date: formatDateTime(row.date)
            }));

            res.json(formatted);

        }

    );

});


/* ================= ADMIN VIEW ================= */

app.get("/admin/:deptId", (req, res) => {

    const deptId =
        req.params.deptId;

    const sql = `

        SELECT
            c.*,
            s.name

        FROM complaint c

        JOIN student s

        ON c.student_id =
           s.student_id

        WHERE c.dept_id = ?

        ORDER BY
        c.complaint_id DESC

    `;

    db.query(

        sql,

        [deptId],

        (err, result) => {

            if (err) {

                console.error(err);

                return res
                .status(500)
                .json({

                    message:
                    "Database error"

                });

            }

            const formatted = result.map(row => ({
                ...row,
                date: formatDateTime(row.date)
            }));

            res.json(formatted);

        }

    );

});


/* ================= UPDATE STATUS ================= */

app.put("/update/:id", (req, res) => {

    const {
        status
    } = req.body;

    if (!status) {

        return res
        .status(400)
        .json({
            message:
            "Status required"
        });

    }

    const sql =

        `UPDATE complaint
         SET status=?
         WHERE complaint_id=?`;

    db.query(

        sql,

        [

            status,
            req.params.id

        ],

        err => {

            if (err) {

                console.error(err);

                return res
                .status(500)
                .json({

                    message:
                    "Unable to update"

                });

            }

            res.json({

                message:
                "Status Updated"

            });

        }

    );

});


/* ================= DELETE ================= */

app.delete("/delete/:id", (req, res) => {

    const sql =

        `DELETE FROM complaint
         WHERE complaint_id=?`;

    db.query(

        sql,

        [req.params.id],

        err => {

            if (err) {

                console.error(err);

                return res
                .status(500)
                .json({

                    message:
                    "Unable to delete"

                });

            }

            res.json({

                message:
                "Deleted"

            });

        }

    );

});


/* ================= START SERVER ================= */

app.listen(

    3000,

    () => {

        console.log(
            "Server running on port 3000"
        );

    }

);
