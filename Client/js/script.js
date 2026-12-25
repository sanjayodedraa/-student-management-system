
const password = document.getElementById('password');
const togglepassword = document.getElementById('togglePassword');

if (togglepassword && password) {

    togglepassword.addEventListener('click', function () {
        if (password.type === 'password') {
            password.type = 'text';
        }
        else {
            password.type = 'password';
        }
    });
}
const btn = document.getElementById('loginButton');
const userid = document.getElementById('useridLabel');
// const password = document.getElementById('password');
if (btn && userid && password) {
    btn.addEventListener('click', function (event) {
        event.preventDefault();
        if (userid.value === '') {
            alert('Please enter your User ID');
        }
        else if (password.value === '') {
            alert('Please enter your Password');
        }
        else {

            fetch("http://localhost:5000/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    userid: userid.value,
                    password: password.value

                })

            })

                .then(response => response.json())

                .then(data => {

                    if (!data.success) {

                        alert(data.message);

                        return;

                    }

                    if (data.role === "Student") {

                        window.location.href = "student-dashboard.html";

                    }

                    else if (data.role === "Teacher") {

                        window.location.href = "teacher-dashboard.html";

                    }

                    else if (data.role === "HOD") {

                        window.location.href = "hod-dashboard.html";

                    }

                })

                .catch(error => {

                    console.error(error);

                    alert("Server Error");

                });

        }
    });
}

// teacher assignment

const assignmentForm = document.getElementById('assignmentForm');
if (assignmentForm) {
    assignmentForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const subject = document.getElementById('subject').value;
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const dueDate = document.getElementById('dueDate').value;

        if (subject === '' || title === '' || description === '' || dueDate === '') {
            alert('Please fill in all fields');
        }
        else {

            fetch("http://localhost:5000/assignments", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    subject: subject,
                    title: title,
                    description: description,
                    dueDate: dueDate

                })

            })
                .then(response => response.json())
                .then(data => {

                    alert(data.message);

                    assignmentForm.reset();
                    loadAssignments();

                })
                .catch(error => {

                    console.error(error);

                    alert("Something went wrong!");

                });

        }
    });
}


// fetch assignments for student dashboard

const assignmentList = document.getElementById("assignmentList");

if (assignmentList) {

    fetch("http://localhost:5000/assignments")

        .then(response => response.json())

        .then(data => {

            assignmentList.innerHTML = "";

            data.forEach(assignment => {

                assignmentList.innerHTML += `

                <div class="card shadow mb-3">

                    <div class="card-body">

                        <h4>${assignment.title}</h4>

                        <h6>${assignment.subject}</h6>

                        <p>${assignment.description}</p>

                        <span class="badge bg-danger">
                            Due: ${assignment.due_date.substring(0, 10)}
                        </span>

                    </div>

                </div>

                `;

            });

        })

        .catch(error => {

            console.log(error);

        });

}

// Display assignments on Teacher Dashboard

const teacherAssignmentList = document.getElementById("teacherAssignmentList");

if (teacherAssignmentList) {

    loadAssignments();

}

function loadAssignments() {

    console.log("Loading teacher assignments...");
    fetch("http://localhost:5000/assignments")

        .then(response => response.json())

        .then(data => {

            console.log(data);

            teacherAssignmentList.innerHTML = "";

            data.forEach(assignment => {

                teacherAssignmentList.innerHTML += `

                <div class="card shadow mb-3">

                    <div class="card-body">

                        <h4>${assignment.title}</h4>

                        <h6>${assignment.subject}</h6>

                        <p>${assignment.description}</p>

                        <p>
                            <strong>Due:</strong>
                            ${assignment.due_date.substring(0, 10)}
                        </p>

                        <button
                            class="btn btn-danger"
                            onclick="deleteAssignment(${assignment.id})">

                            Delete

                        </button>

                    </div>

                </div>

                `;

            });

        });

}

function deleteAssignment(id) {

    if (confirm("Are you sure you want to delete this assignment?")) {

        fetch(`http://localhost:5000/assignments/${id}`, {

            method: "DELETE"

        })
            .then(response => response.json())
            .then(data => {

                alert(data.message);

                loadAssignments();

            })
            .catch(error => {

                console.error(error);

                alert("Failed to delete assignment.");

            });

    }

}

// announcement teacher dashboard

const announcementForm = document.getElementById("announcementForm");

if (announcementForm) {

    announcementForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = document.getElementById("announcementTitle").value;
        const message = document.getElementById("announcementMessage").value;

        if (title === "" || message === "") {
            alert("Please fill in all fields");
            return;
        }

        fetch("http://localhost:5000/announcements", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                message
            })

        })
            .then(response => response.json())
            .then(data => {

                alert(data.message);

                announcementForm.reset();

                loadAnnouncements();

            })
            .catch(error => {

                console.error(error);

            });

    });

}

// Display announcements on Teacher Dashboard

const announcementList = document.getElementById("announcementList");

if (announcementList) {
    loadAnnouncements();
}

function loadAnnouncements() {

    fetch("http://localhost:5000/announcements")

        .then(response => response.json())

        .then(data => {

            announcementList.innerHTML = "";

            data.forEach(item => {

                announcementList.innerHTML += `

                    <div class="card shadow mb-3">

                        <div class="card-body">

                       
                            <h5>${item.title}</h5>

                            <p>${item.message}</p>

                            <small class="text-muted">
                                ${new Date(item.created_at).toLocaleString()}
                            </small>

                            

                        </div>

                    </div>

                `;

            });

        });

}

//delete announcement

function deleteAnnouncement(id) {

    if (!confirm("Delete this announcement?")) return;

    fetch(`http://localhost:5000/announcements/${id}`, {

        method: "DELETE"

    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        loadAnnouncements();

    })

    .catch(error => {

        console.error(error);

    });

}



// Display announcements on Student Dashboard

const studentAnnouncementList = document.getElementById("studentAnnouncementList");

if (studentAnnouncementList) {
    loadStudentAnnouncements();
}

function loadStudentAnnouncements() {

    fetch("http://localhost:5000/announcements")

        .then(response => response.json())

        .then(data => {

            studentAnnouncementList.innerHTML = "";

            data.forEach(item => {

                studentAnnouncementList.innerHTML += `

                <div class="card shadow-sm mb-3 border-start border-warning border-4">

                    <div class="card-body">

                        <h5>${item.title}</h5>

                        <p>${item.message}</p>

                        <small class="text-muted">
                            Posted: ${new Date(item.created_at).toLocaleString()}
                        </small>

                    </div>

                </div>

                `;

            });

        })
        .catch(error => {

            console.error(error);

        });

}

// Study Material Upload

const studyMaterialForm = document.getElementById("studyMaterialForm");

if (studyMaterialForm) {

    studyMaterialForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const formData = new FormData();

        formData.append(
            "subject",
            document.getElementById("materialSubject").value
        );

        formData.append(
            "title",
            document.getElementById("materialTitle").value
        );

        formData.append(
            "file",
            document.getElementById("materialFile").files[0]
        );

        fetch("http://localhost:5000/study-materials", {

            method: "POST",

            body: formData

        })
            .then(response => response.json())
            .then(data => {

                alert(data.message);

                studyMaterialForm.reset();

                loadStudyMaterials();

            })
            .catch(error => {

                console.error(error);

                alert("Upload Failed");

            });

    });

}


const studyMaterialList = document.getElementById("studyMaterialList");

if (studyMaterialList) {
    loadStudyMaterials();
}

function loadStudyMaterials() {

    fetch("http://localhost:5000/study-materials")

        .then(response => response.json())

        .then(data => {

            studyMaterialList.innerHTML = "";

            data.forEach(material => {

                studyMaterialList.innerHTML += `

                    <div class="card shadow-sm mb-3">

                        <div class="card-body">

                            <h5>${material.title}</h5>

                            <p><strong>Subject:</strong> ${material.subject}</p>

                            <a
                                href="http://localhost:5000/uploads/${material.file_name}"
                                target="_blank"
                                class="btn btn-success">

                                Download

                            </a>

                        </div>

                    </div>

                `;

            });

        });

}

// Display Study Materials on Student Dashboard

const studentStudyMaterialList = document.getElementById("studentStudyMaterialList");

if (studentStudyMaterialList) {

    loadStudentStudyMaterials();

}

function loadStudentStudyMaterials() {

    fetch("http://localhost:5000/study-materials")

        .then(response => response.json())

        .then(data => {

            studentStudyMaterialList.innerHTML = "";

            data.forEach(material => {

                studentStudyMaterialList.innerHTML += `

                    <div class="card shadow-sm mb-3">

                        <div class="card-body">

                            <h5>${material.title}</h5>

                            <p>
                                <strong>Subject:</strong>
                                ${material.subject}
                            </p>

                            <a
                                href="http://localhost:5000/uploads/${material.file_name}"
                                target="_blank"
                                class="btn btn-primary">

                                Download

                            </a>

                        </div>

                    </div>

                `;

            });

        });

}


// logout functionality

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function (event) {

        event.preventDefault();

        const confirmLogout = confirm("Do you want to logout?");
        // alert("logbtn ckicked");

        if (confirmLogout) {

            window.location.href = "login.html";

        }

    });

}


// HOD Dashboard Counts

const studentCount = document.getElementById("studentCount");

if (studentCount) {

    fetch("http://localhost:5000/dashboard/stats")

        .then(response => response.json())

        .then(data => {

            document.getElementById("studentCount").innerText = data.students;
            document.getElementById("teacherCount").innerText = data.teachers;
            document.getElementById("assignmentCount").innerText = data.assignments;
            document.getElementById("announcementCount").innerText = data.announcements;

        })

        .catch(error => {

            console.error(error);

        });

}
