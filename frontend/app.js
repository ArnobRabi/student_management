// Change this if your FastAPI server runs on a different host/port
const API_BASE = "https://student-management-oncg.onrender.com/students";

const statusBox = document.getElementById("status");
const tableBody = document.getElementById("studentTableBody");

function showStatus(message, isError = false) {
  statusBox.textContent = message;
  statusBox.className = isError ? "err" : "ok";
}

// GET /students
async function loadStudents() {
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error(`Failed to load (${res.status})`);
    const students = await res.json();

    tableBody.innerHTML = "";
    if (!Array.isArray(students) || students.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7">No students found.</td></tr>`;
      return;
    }

    students.forEach((s) => {
      const row = document.createElement("tr");
      const created = s.created_at ? new Date(s.created_at).toLocaleString() : "-";
      row.innerHTML = `
        <td>${s.id}</td>
        <td>${s.roll}</td>
        <td>${s.name}</td>
        <td>${s.age}</td>
        <td>${s.email}</td>
        <td>${created}</td>
        <td>
          <button class="secondary" onclick="fillUpdate('${s.roll}', '${s.name}', ${s.age}, '${s.email}')">Edit</button>
          <button class="danger" onclick="deleteStudent(${s.id})">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  } catch (err) {
    showStatus(err.message, true);
  }
}

// Helper to pre-fill the update form
function fillUpdate(roll, name, age, email) {
  document.getElementById("updRoll").value = roll;
  document.getElementById("updName").value = name;
  document.getElementById("updAge").value = age;
  document.getElementById("updEmail").value = email;
}

// POST /students
document.getElementById("addForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById("addName").value.trim(),
    age: Number(document.getElementById("addAge").value),
    email: document.getElementById("addEmail").value.trim(),
    roll: document.getElementById("addRoll").value.trim(),
  };

  try {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Add failed (${res.status})`);
    e.target.reset();
    showStatus("Student added successfully.");
    loadStudents();
  } catch (err) {
    showStatus(err.message, true);
  }
});

// PATCH /students/{roll}
document.getElementById("updateForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const roll = document.getElementById("updRoll").value.trim();
  const payload = {};

  const name = document.getElementById("updName").value.trim();
  const age = document.getElementById("updAge").value;
  const email = document.getElementById("updEmail").value.trim();

  if (name) payload.name = name;
  if (age !== "") payload.age = Number(age);
  if (email) payload.email = email;

  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(roll)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Update failed (${res.status})`);
    e.target.reset();
    showStatus(`Student with roll "${roll}" updated.`);
    loadStudents();
  } catch (err) {
    showStatus(err.message, true);
  }
});

// DELETE /students/{student_id}
async function deleteStudent(studentId) {
  if (!confirm(`Delete student ID ${studentId}?`)) return;
  try {
    const res = await fetch(`${API_BASE}/${studentId}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Delete failed (${res.status})`);
    showStatus(`Student ID ${studentId} deleted.`);
    loadStudents();
  } catch (err) {
    showStatus(err.message, true);
  }
}

// DELETE /students/all
document.getElementById("deleteAllBtn").addEventListener("click", async () => {
  if (!confirm("Are you sure you want to delete ALL students?")) return;
  try {
    const res = await fetch(`${API_BASE}/all`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Delete all failed (${res.status})`);
    showStatus("All students deleted.");
    loadStudents();
  } catch (err) {
    showStatus(err.message, true);
  }
});

document.getElementById("refreshBtn").addEventListener("click", loadStudents);

// Initial load
loadStudents();