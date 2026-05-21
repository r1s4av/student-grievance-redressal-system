const API_BASE = "http://localhost:3000";

const DEPT_NAMES = {
    "1": "Academic",
    "2": "Technical",
    "3": "Hostel",
    "4": "Library"
};

// ================= LOGIN =================
function initializeLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const role = document.getElementById("role").value;

        try {
            const res = await fetch(`${API_BASE}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, role }) // ✅ FIX
            });

            const data = await res.json();

            if (!data.user) {
                alert("Invalid Login");
                return;
            }

            // ✅ STORE DATA
            localStorage.setItem("user_id",
                role === "student"
                    ? data.user.student_id
                    : data.user.admin_id
            );

            localStorage.setItem("student_id", data.user.student_id || "");
            localStorage.setItem("user_name", data.user.name);
            localStorage.setItem("dept_id", data.user.dept_id);
            localStorage.setItem("dept_name",
                DEPT_NAMES[String(data.user.dept_id)]
            );
            localStorage.setItem("role", role);

            // redirect
            if (role === "student") {
                window.location.href = "student/dashboard.html";
            } else {
                window.location.href = "admin/dashboard.html";
            }

        } catch {
            alert("Server error");
        }
    });
}

// ================= FORMAT DATE =================
function formatDate(dateStr) {

    if (!dateStr) return "-";

    const d = new Date(dateStr);

    if (isNaN(d)) return dateStr;

    // ✅ FIX TIMEZONE ISSUE
    return d.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata"
    });
}

// ================= STUDENT DASHBOARD =================
function renderStudentDashboard() {

    const username = document.getElementById("username");
    if (!username) return;

    const studentId = localStorage.getItem("user_id");
    if (!studentId) {
        window.location.href = "../login.html";
        return;
    }

    // ✅ SHOW NAME
    username.innerText = localStorage.getItem("user_name");

    fetch(`${API_BASE}/student/${studentId}`)
    .then(res => res.json())
    .then(data => {

        const total = data.length;
        const pending = data.filter(c => c.status === "Pending").length;
        const resolved = data.filter(c => c.status === "Resolved").length;

        document.getElementById("total").innerText = total;
        document.getElementById("pending").innerText = pending;
        document.getElementById("resolved").innerText = resolved;
    });
}

// ================= VIEW COMPLAINTS =================
function renderStudentView() {

    const tbody = document.getElementById("tableBody");
    if (!tbody) return;

    const studentId = localStorage.getItem("user_id");

    fetch(`${API_BASE}/student/${studentId}`)
    .then(res => res.json())
    .then(data => {

        tbody.innerHTML = "";

        if (data.length === 0) {
            tbody.innerHTML =
            `<tr><td colspan="5">No complaints found</td></tr>`;
            return;
        }

        data.forEach(c => {

            let statusClass =
                c.status === "Resolved"
                ? "status-resolved"
                : "status-pending";

            tbody.innerHTML += `
            <tr>
                <td>${c.complaint_id}</td>
                <td>${c.category}</td>
                <td>${c.description}</td>
                <td>
                    <span class="${statusClass}">
                        ${c.status}
                    </span>
                </td>
                <td>${formatDate(c.date)}</td>
            </tr>
            `;
        });

    });
}

// ================= LOGOUT =================
function logout() {
    localStorage.clear();
    window.location.href = "../login.html";
}

// ================= INIT =================
window.onload = function () {
    initializeLogin();
    renderStudentDashboard();
    renderStudentView();
};