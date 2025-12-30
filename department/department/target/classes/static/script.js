const API_URL = "/departments";

window.onload = loadDepartments;

// GET all
function loadDepartments() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("departmentList");
            list.innerHTML = "";

            data.forEach(d => {
                const div = document.createElement("div");
                div.className = "card";

                div.innerHTML = `
                    <h3>${d.name}</h3>
                    <p>${d.description}</p>
                    <button class="edit" onclick="editDepartment(${d.id}, '${d.name}', '${d.description}')">Edit</button>
                    <button class="delete" onclick="deleteDepartment(${d.id})">Delete</button>
                `;

                list.appendChild(div);
            });
        });
}

// POST / PUT
function saveDepartment() {
    const id = document.getElementById("deptId").value;
    const name = document.getElementById("name").value;
    const description = document.getElementById("description").value;

    if (!name || !description) {
        alert("Please fill all fields");
        return;
    }

    const method = id ? "PUT" : "POST";
    const url = id ? `${API_URL}/${id}` : API_URL;

    fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description })
    })
    .then(() => {
        resetForm();
        loadDepartments();
    });
}

// DELETE
function deleteDepartment(id) {
    if (!confirm("Delete this department?")) return;

    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(loadDepartments);
}

// EDIT
function editDepartment(id, name, description) {
    document.getElementById("deptId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("description").value = description;
}

// RESET
function resetForm() {
    document.getElementById("deptId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
}
