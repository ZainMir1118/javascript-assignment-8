// Array to store users
let users = [];

// Constructor Function
function User(firstName, lastName, email, dob) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.dob = dob;
}

// Prototype Method (Age calculate karne ke liye)
User.prototype.calculateAge = function () {
    let today = new Date();
    let birthDate = new Date(this.dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

// Show Image Function
function image() {
    let output = document.getElementById("output");
    output.innerHTML = `
        <div class="text-center">
            <img src="https://picsum.photos/300/200" class="img-fluid rounded shadow"/>
        </div>
    `;
}

// Show Table Function
function born() {
    let output = document.getElementById("output");

    if (!users.length) {
        output.innerHTML = "<p class='text-danger text-center'>No Users Found!</p>";
        return;
    }

    let table = `
        <div class="table-responsive">
        <table class="table table-bordered table-striped">
            <thead class="table-dark">
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>DOB</th>
                    <th>Age</th>
                </tr>
            </thead>

    `;

    users.forEach(user => {
        table += `
            <tr>
                <td>${user.firstName}</td>
                <td>${user.lastName}</td>
                <td>${user.email}</td>
                <td>${user.dob}</td>
                <td>${user.calculateAge()}</td>
            </tr>
        `;
    });

    table += `
            </tbody>
        </table>
        </div>
    `;

    output.innerHTML = table;
}

// Print Users in Console
function birthDay() {
    if (!users.length) {
        console.log("No users available");
        return;
    }

    users.forEach(user => {
        console.log(`
        Name: ${user.firstName} ${user.lastName}
        Email: ${user.email}
        DOB: ${user.dob}
        Age: ${user.calculateAge()}
        ---------------------------
        `);
    });
}

// Handle Form Submit
function handleSubmit(event) {
    event.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let email = document.getElementById("email").value;
    let dob = document.getElementById("dob").value;

    if (!firstName || !lastName || !email || !dob) {
        alert("Please fill all fields!");
        return;
    }

    // Create new user using Constructor
    let newUser = new User(firstName, lastName, email, dob);

    // Push to array
    users.push(newUser);

    alert("User Added Successfully!");

    document.querySelector("form").reset();
}

// Clear Output
function clearOutput() {
    document.getElementById("output").innerHTML = "";
}