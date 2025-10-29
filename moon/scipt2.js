const studentForm = document.getElementById('student-form');
const studentTableBody = document.querySelector('#student-table tbody');

const API_URL = 'http://localhost:3000/students'; // Assuming your backend is running on this URL

// Function to fetch and display all students
const fetchStudents = async () => {
    try {
        const response = await fetch(API_URL);
        const students = await response.json();
        studentTableBody.innerHTML = '';
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.cgpa}</td>
                <td class="action-buttons">
                    <button class="edit-btn" onclick="editStudent('${student._id}')">Edit</button>
                    <button class="delete-btn" onclick="deleteStudent('${student._id}')">Delete</button>
                </td>
            `;
            studentTableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error fetching students:', error);
    }
};

// Function to add a new student
studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const studentId = document.getElementById('student-id').value;
    const studentName = document.getElementById('student-name').value;
    const studentCgpa = document.getElementById('student-cgpa').value;

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: studentId, name: studentName, cgpa: studentCgpa }),
        });
        studentForm.reset();
        fetchStudents();
    } catch (error) {
        console.error('Error adding student:', error);
    }
});

// Function to delete a student
const deleteStudent = async (studentId) => {
    try {
        await fetch(${API_URL}/${studentId}, {
            method: 'DELETE',
        });
        fetchStudents();
    } catch (error) {
        console.error('Error deleting student:', error);
    }
};

// Function to edit a student (placeholder for a more complete implementation)
const editStudent = (studentId) => {
    // A more complete solution would involve creating a modal or form to edit the student's details
    alert(Editing student with ID: ${studentId});
};

// Initial call to fetch students when the page loads
document.addEventListener('DOMContentLoaded', fetchStudents);