// CarePoint Hospital - Simple JavaScript

// Hospital information stored in an object
var hospitalInfo = {
    name: "CarePoint Hospital",
    address: "Corner M.J. Cuenco Ave, R. Palma Street, Cebu City, 6000"
};

// Array of doctor objects
var doctors = [
    { name: "Dr. Sarah Johnson", specialization: "Cardiology", availability: "Monday - Friday, 9am - 5pm" },
    { name: "Dr. Michael Chen", specialization: "Neurology", availability: "Tuesday - Saturday, 10am - 6pm" },
    { name: "Dr. Emily Davis", specialization: "Pediatrics", availability: "Monday - Thursday, 8am - 4pm" },
    { name: "Zandro Francis J. Delgado", specialization: "General Surgery", availability: "Wednesday - Sunday, 11am - 7pm" },
    { name: "Dr. Olivia Martinez", specialization: "Dermatology", availability: "Monday - Friday, 9am - 5pm" },
    { name: "Dr. James Wilson", specialization: "Orthopedics", availability: "Tuesday - Saturday, 10am - 6pm" },
    { name: "Dr. Sophia Lee", specialization: "Gynecology", availability: "Monday - Thursday, 8am - 4pm" },
    { name: "Dr. Daniel Kim", specialization: "Ophthalmology", availability: "Wednesday - Sunday, 11am - 7pm" }
];

// Function 1: Display hospital name and address on the webpage
function displayHospitalInfo() {
    var nameElement = document.getElementById("hospitalNameDisplay");
    var addressElement = document.getElementById("hospitalAddressDisplay");

    if (nameElement) {
        nameElement.textContent = hospitalInfo.name;
    }
    if (addressElement) {
        addressElement.textContent = hospitalInfo.address;
    }
}

// Function 2: Display doctors from the array using a loop
function displayDoctors() {
    var doctorsList = document.getElementById("doctorsList");

    if (!doctorsList) {
        return;
    }

    for (var i = 0; i < doctors.length; i++) {
        var doctor = doctors[i];

        var card = document.createElement("div");
        card.className = "doctor-card";

        var avatar = document.createElement("div");
        avatar.className = "doctor-avatar";
        avatar.textContent = "Dr";

        var nameElement = document.createElement("h3");
        nameElement.textContent = doctor.name;

        var specialtyElement = document.createElement("span");
        specialtyElement.className = "specialty";
        specialtyElement.textContent = doctor.specialization;

        var availabilityElement = document.createElement("p");
        availabilityElement.textContent = "Available: " + doctor.availability;

        card.appendChild(avatar);
        card.appendChild(nameElement);
        card.appendChild(specialtyElement);
        card.appendChild(availabilityElement);

        doctorsList.appendChild(card);
    }
}

// Function 3: Read patient name from form and show confirmation message
function bookAppointment() {
    var fullName = document.getElementById("fullName").value;

    if (fullName === "") {
        alert("Please enter your name.");
        return false;
    }

    var confirmationMessage = document.getElementById("confirmationMessage");

    if (confirmationMessage) {
        confirmationMessage.innerHTML = "Thank you, " + fullName + "! Your appointment has been booked.";
        confirmationMessage.classList.add("active");
    }

    return false;
}

// Run the display functions when the page loads
displayHospitalInfo();
displayDoctors();
