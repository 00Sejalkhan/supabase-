const SUPABASE_URL = "https://rgpjrpyupnxtujbqwwdv.supabase.co";  
const SUPABASE_KEY = " sb_publishable_jX6XctXqr-2GUfnPzDRP7A_MtZm3Sl8 ";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let editId = null;
const form = document.getElementById("studentForm");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

// Fetch Students
async function fetchStudents() {
  const { data, error } = await supabaseClient
    .from("student-mengement")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    message.textContent = "Error: " + error.message;
    return;
  }

  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  data.forEach(student => {
    table.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>
          <button class="editBtn" onclick="editStudent(${student.id}, '${student.name}', '${student.email}', '${student.course}')">Edit</button>
          <button class="deleteBtn" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      </tr>`;
  });
}

// Add / Update Student
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const course = document.getElementById("course").value.trim();

  if (editId) {
    const { error } = await supabaseClient
      .from("student-mengement")
      .update({ name, email, course })
      .eq("id", editId);
    message.textContent = error ? error.message : "Student updated successfully!";
    editId = null;
    submitBtn.textContent = "Add Student";
  } else {
    const { error } = await supabaseClient
      .from("student-mengement")
      .insert([{ name, email, course }]);
    message.textContent = error ? error.message : "Student added successfully!";
  }

  form.reset();
  fetchStudents();
});

// Edit
function editStudent(id, name, email, course) {
  editId = id;
  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
  document.getElementById("course").value = course;
  submitBtn.textContent = "Update Student";
}

// Delete
async function deleteStudent(id) {
  const { error } = await supabaseClient
    .from("student-mengement")
    .delete()
    .eq("id", id);
  message.textContent = error ? error.message : "Student deleted successfully!";
  fetchStudents();
}

fetchStudents();