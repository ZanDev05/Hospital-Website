// CarePoint Hospital - Simple JavaScript

// Hospital information stored in an object
var hospitalInfo = {
  name: "CarePoint Hospital",
  address: "Corner M.J. Cuenco Ave, R. Palma Street, Cebu City, 6000",
};

// Array of doctor objects
var doctors = [
  {
    name: "Dr. Sarah Johnson",
    specialization: "Cardiology",
    availability: "Monday - Friday, 9am - 5pm",
  },
  {
    name: "Dr. Michael Chen",
    specialization: "Neurology",
    availability: "Tuesday - Saturday, 10am - 6pm",
  },
  {
    name: "Dr. Emily Davis",
    specialization: "Pediatrics",
    availability: "Monday - Thursday, 8am - 4pm",
  },
  {
    name: "Zandro Francis J. Delgado",
    specialization: "General Surgery",
    availability: "Wednesday - Sunday, 11am - 7pm",
  },
  {
    name: "Dr. Olivia Martinez",
    specialization: "Dermatology",
    availability: "Monday - Friday, 9am - 5pm",
  },
  {
    name: "Dr. James Wilson",
    specialization: "Orthopedics",
    availability: "Tuesday - Saturday, 10am - 6pm",
  },
  {
    name: "Dr. Sophia Lee",
    specialization: "Gynecology",
    availability: "Monday - Thursday, 8am - 4pm",
  },
  {
    name: "Dr. Daniel Kim",
    specialization: "Ophthalmology",
    availability: "Wednesday - Sunday, 11am - 7pm",
  },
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
    confirmationMessage.innerHTML =
      "Thank you, " + fullName + "! Your appointment has been booked.";
    confirmationMessage.classList.add("active");
  }

  return false;
}

// Run the display functions when the page loads
displayHospitalInfo();
displayDoctors();

// ----------------------------------------------------------------------------
// PATTERN 1: SIMPLE FACTORY
// Feature: Creating doctor records.
// How it works: A single factory function returns a doctor object that matches
// the existing doctor shape { name, specialization, availability }.
// Existing data used: Same shape as objects in the `doctors` array.
// Additional code: createDoctorRecord() factory function below.
// ----------------------------------------------------------------------------
function createDoctorRecord(name, specialization, availability) {
  var doctor = {
    name: name,
    specialization: specialization,
    availability: availability,
  };
  return doctor;
}

// Create a new doctor record using the Simple Factory.
// This record matches the existing doctor shape and can work with existing
// doctor-related functionality.
var newDoctorSimpleFactory = createDoctorRecord(
  "Dr. Lisa Wong",
  "Cardiology",
  "Monday - Friday, 9am - 5pm",
);

console.log("[Simple Factory] Doctor created:", newDoctorSimpleFactory.name);

// ----------------------------------------------------------------------------
// PATTERN 2: FACTORY METHOD
// Feature: Creating patient records.
// How it works: PatientFactory is an object with a createPatient() factory
// method that builds and returns a patient object.
// Existing data used: Mirrors the appointment form fields (name, email, phone,
// department, doctor, date) used by bookAppointment().
// Additional code: PatientFactory object below.
// ----------------------------------------------------------------------------
var PatientFactory = {
  createPatient: function (
    name,
    email,
    phone,
    department,
    doctor,
    appointmentDate,
  ) {
    var patient = {
      name: name,
      email: email,
      phone: phone,
      department: department,
      doctor: doctor,
      appointmentDate: appointmentDate,
      status: "Pending",
    };
    return patient;
  },
};

// Create a new patient record using the Factory Method.
var newPatient = PatientFactory.createPatient(
  "John Doe",
  "john@example.com",
  "(555) 000-0000",
  "Cardiology",
  "Dr. Sarah Johnson",
  "2026-12-01",
);

console.log("[Factory Method] Patient created:", newPatient.name);

// ----------------------------------------------------------------------------
// PATTERN 3: ABSTRACT FACTORY
// Feature: Organizing hospital departments.
// How it works: DepartmentFactory.createDepartmentBundle() returns a family of
// related objects for a department: description, services, and doctors.
// Existing data used: Department names match the <select id="department"> options
// in the appointment form.
// Additional code: DepartmentFactory object below.
// ----------------------------------------------------------------------------
var DepartmentFactory = {
  createDepartmentBundle: function (departmentName) {
    var bundle = {
      department: departmentName,
      description: "General medical services.",
      services: ["General Consultation"],
      doctors: [],
    };

    if (departmentName === "Cardiology") {
      bundle.description =
        "Advanced diagnostic and treatment options for heart health.";
      bundle.services = [
        "ECG",
        "Echocardiogram",
        "Stress Test",
        "Cardiac Consultation",
      ];
      bundle.doctors = ["Dr. Sarah Johnson"];
    } else if (departmentName === "Neurology") {
      bundle.description =
        "Comprehensive diagnosis and care for brain and nervous system disorders.";
      bundle.services = ["MRI", "EEG", "Neurology Consultation", "Stroke Care"];
      bundle.doctors = ["Dr. Michael Chen"];
    } else if (departmentName === "Pediatrics") {
      bundle.description =
        "Dedicated medical care for infants, children, and adolescents.";
      bundle.services = [
        "Well Child Visit",
        "Vaccinations",
        "Pediatric Consultation",
      ];
      bundle.doctors = ["Dr. Emily Davis"];
    } else if (departmentName === "Orthopedics") {
      bundle.description =
        "Specialized treatment for bone, joint, and muscular conditions.";
      bundle.services = [
        "X-Ray",
        "Fracture Care",
        "Joint Replacement",
        "Orthopedic Consultation",
      ];
      bundle.doctors = ["Dr. James Wilson"];
    } else if (departmentName === "General Checkup") {
      bundle.description =
        "Routine wellness exams, preventive care, and health screenings.";
      bundle.services = [
        "General Consultation",
        "Blood Test",
        "Health Screening",
      ];
      bundle.doctors = ["Dr. Olivia Martinez"];
    } else if (departmentName === "Emergency Care") {
      bundle.description =
        "Round-the-clock emergency medical services for critical care.";
      bundle.services = ["ER Triage", "Trauma Care", "Emergency Resuscitation"];
      bundle.doctors = ["Dr. Daniel Kim"];
    }

    return bundle;
  },
};

// Create a department bundle using the Abstract Factory.
var cardiologyBundle = DepartmentFactory.createDepartmentBundle("Cardiology");

console.log(
  "[Abstract Factory] Department bundle:",
  cardiologyBundle.department,
);

// ----------------------------------------------------------------------------
// PATTERN 4: STATIC FACTORY FUNCTION
// Feature: Creating medical service records.
// How it works: MedicalServiceFactory.create() is a static factory method that
// returns a service object { name, icon, description }.
// Existing data used: Service names/icons match the services shown on the page.
// Additional code: MedicalServiceFactory object below.
// ----------------------------------------------------------------------------
var MedicalServiceFactory = {
  create: function (name, icon, description) {
    var service = {
      name: name,
      icon: icon,
      description: description,
    };
    return service;
  },
};

// Create a new medical service record using the Static Factory Function.
var newService = MedicalServiceFactory.create(
  "Physiotherapy",
  "🦿",
  "Rehabilitation and physical therapy services to restore movement and function.",
);

console.log("[Static Factory] Service created:", newService.name);

// ----------------------------------------------------------------------------
// PATTERN 5: CLASS-BASED FACTORY
// Feature: Creating appointment records.
// How it works: AppointmentFactory is a constructor-function-based factory that
// builds appointment objects from form field values, compatible with the
// existing bookAppointment() flow.
// Existing data used: Form fields #fullName, #email, #phone, #department,
// #doctor, #appointmentDate.
// Additional code: AppointmentFactory constructor below.
// ----------------------------------------------------------------------------
function AppointmentFactory() {}
AppointmentFactory.create = function (
  fullName,
  email,
  phone,
  department,
  doctor,
  date,
) {
  var appointment = {
    patientName: fullName,
    patientEmail: email,
    patientPhone: phone,
    department: department,
    doctor: doctor,
    appointmentDate: date,
    status: "Scheduled",
    createdAt: new Date(),
  };
  return appointment;
};

// Example: create an appointment record using the Class-Based Factory.
var newAppointment = AppointmentFactory.create(
  "John Doe",
  "john@example.com",
  "(555) 000-0000",
  "Cardiology",
  "Dr. Sarah Johnson",
  "2026-12-01",
);

console.log(
  "[Class-Based Factory] Appointment created for:",
  newAppointment.patientName,
);

// ----------------------------------------------------------------------------
// PATTERN 6: CONSTRUCTOR FACTORY
// Feature: Creating doctor records.
// How it works: DoctorRecord is a constructor function. createDoctorViaConstructor
// is a factory function that uses `new DoctorRecord(...)` to build a doctor
// object matching the existing shape.
// Existing data used: Same doctor shape as the `doctors` array objects.
// Additional code: DoctorRecord constructor and createDoctorViaConstructor below.
// ----------------------------------------------------------------------------
function DoctorRecord(name, specialization, availability) {
  this.name = name;
  this.specialization = specialization;
  this.availability = availability;
}

function createDoctorViaConstructor(name, specialization, availability) {
  return new DoctorRecord(name, specialization, availability);
}

// Create a doctor record using the Constructor Factory.
var newDoctorConstructor = createDoctorViaConstructor(
  "Dr. Robert Kim",
  "Dermatology",
  "Monday - Friday, 9am - 5pm",
);

console.log("[Constructor Factory] Doctor created:", newDoctorConstructor.name);

// ----------------------------------------------------------------------------
// PATTERN 7: FACTORY FUNCTION WITH SWITCH
// Feature: Creating staff/role-based records (doctors, nurses, receptionists,
// pharmacists).
// How it works: createStaffMember() uses a switch statement on the role
// parameter to assign role-specific duties, then returns a staff object.
// Existing data used: Department names match hospital departments.
// Additional code: createStaffMember() factory function below.
// ----------------------------------------------------------------------------
function createStaffMember(role, name, department, contact) {
  var staff = {
    name: name,
    role: role,
    department: department,
    contact: contact,
  };

  switch (role) {
    case "Doctor":
      staff.duty = "Patient consultation and treatment";
      break;
    case "Nurse":
      staff.duty = "Patient care and medication assistance";
      break;
    case "Receptionist":
      staff.duty = "Appointment scheduling and front desk support";
      break;
    case "Pharmacist":
      staff.duty = "Medication dispensing and patient counseling";
      break;
    default:
      staff.duty = "General hospital support";
  }

  return staff;
}

// Create staff members using the Factory Function with Switch.
var staffDoctor = createStaffMember(
  "Doctor",
  "Dr. Sarah Johnson",
  "Cardiology",
  "(555) 100-0001",
);
var staffNurse = createStaffMember(
  "Nurse",
  "Nurse Angela Reyes",
  "Pediatrics",
  "(555) 100-0002",
);

console.log(
  "[Switch Factory] Staff created:",
  staffDoctor.name,
  "-",
  staffDoctor.role,
);

// ----------------------------------------------------------------------------
// COMPANION STORAGE FOR RECORDS CREATED BY FACTORIES
// These arrays hold factory-created records. They are separate from the existing
// `hospitalInfo` and `doctors` variables so existing functionality is unchanged.
// ----------------------------------------------------------------------------
var factoryCreatedDoctors = [];
var factoryCreatedPatients = [];
var factoryCreatedAppointments = [];
var factoryCreatedServices = [];
var factoryCreatedDepartments = [];
var factoryCreatedStaff = [];

// Store the example records created above.
factoryCreatedDoctors.push(newDoctorSimpleFactory);
factoryCreatedDoctors.push(newDoctorConstructor);
factoryCreatedPatients.push(newPatient);
factoryCreatedAppointments.push(newAppointment);
factoryCreatedServices.push(newService);
factoryCreatedDepartments.push(cardiologyBundle);
factoryCreatedStaff.push(staffDoctor);
factoryCreatedStaff.push(staffNurse);

// ----------------------------------------------------------------------------
// INTEGRATION HELPER: Connect factory records to existing website functionality
// ----------------------------------------------------------------------------

// Reads appointment form values and builds an appointment object using the
// Class-Based Factory. Does NOT modify bookAppointment(); it only reads the same
// form fields the existing function reads.
function buildAppointmentFromForm() {
  var fullName = document.getElementById("fullName");
  var email = document.getElementById("email");
  var phone = document.getElementById("phone");
  var department = document.getElementById("department");
  var doctor = document.getElementById("doctor");
  var appointmentDate = document.getElementById("appointmentDate");

  if (!fullName || !department || !appointmentDate) {
    return null;
  }

  var appointment = AppointmentFactory.create(
    fullName.value,
    email ? email.value : "",
    phone ? phone.value : "",
    department.value,
    doctor ? doctor.value : "Any Available Specialist",
    appointmentDate.value,
  );

  factoryCreatedAppointments.push(appointment);
  return appointment;
}

// ----------------------------------------------------------------------------
// PATTERN 8: FACTORY FUNCTION WITH IF/ELSE
// Feature: Selecting doctors based on specialization.
// How it works: Uses if/else statements to match a requested specialization
// against doctors in the existing `doctors` array and returns a matching
// doctor record.
// Existing data used: The `doctors` array.
// ----------------------------------------------------------------------------
function findDoctorBySpecializationIfElse(specialization) {
  var selectedDoctor = null;
  for (var i = 0; i < doctors.length; i++) {
    var doctor = doctors[i];
    if (
      doctor.specialization === "Cardiology" &&
      specialization === "Cardiology"
    ) {
      selectedDoctor = doctor;
    } else if (
      doctor.specialization === "Neurology" &&
      specialization === "Neurology"
    ) {
      selectedDoctor = doctor;
    } else if (
      doctor.specialization === "Pediatrics" &&
      specialization === "Pediatrics"
    ) {
      selectedDoctor = doctor;
    } else if (
      doctor.specialization === "Orthopedics" &&
      specialization === "Orthopedics"
    ) {
      selectedDoctor = doctor;
    } else if (
      doctor.specialization === "General Surgery" &&
      specialization === "General Surgery"
    ) {
      selectedDoctor = doctor;
    } else if (
      doctor.specialization === "Dermatology" &&
      specialization === "Dermatology"
    ) {
      selectedDoctor = doctor;
    } else if (
      doctor.specialization === "Gynecology" &&
      specialization === "Gynecology"
    ) {
      selectedDoctor = doctor;
    } else if (
      doctor.specialization === "Ophthalmology" &&
      specialization === "Ophthalmology"
    ) {
      selectedDoctor = doctor;
    }
  }
  return selectedDoctor;
}

var cardiologyDoctorIfElse = findDoctorBySpecializationIfElse("Cardiology");
console.log(
  "[If/Else Factory] Selected doctor:",
  cardiologyDoctorIfElse ? cardiologyDoctorIfElse.name : "Not found",
);

// ----------------------------------------------------------------------------
// PATTERN 9: FACTORY WITH OBJECT MAPPING
// Feature: Creating patient records with department-specific defaults.
// How it works: An object maps department names to factory functions that
// create patient records with department-specific doctor and notes.
// Existing data used: Department names match the <select id="department">
// options in the appointment form.
// ----------------------------------------------------------------------------
var PatientFactoryByDepartment = {
  Cardiology: function (name, phone, date) {
    return {
      name: name,
      phone: phone,
      date: date,
      department: "Cardiology",
      doctor: "Dr. Sarah Johnson",
      notes: "Heart specialist consultation",
    };
  },
  Neurology: function (name, phone, date) {
    return {
      name: name,
      phone: phone,
      date: date,
      department: "Neurology",
      doctor: "Dr. Michael Chen",
      notes: "Brain and nervous system consultation",
    };
  },
  Pediatrics: function (name, phone, date) {
    return {
      name: name,
      phone: phone,
      date: date,
      department: "Pediatrics",
      doctor: "Dr. Emily Davis",
      notes: "Child health consultation",
    };
  },
  Orthopedics: function (name, phone, date) {
    return {
      name: name,
      phone: phone,
      date: date,
      department: "Orthopedics",
      doctor: "Dr. James Wilson",
      notes: "Bone and joint consultation",
    };
  },
  "General Checkup": function (name, phone, date) {
    return {
      name: name,
      phone: phone,
      date: date,
      department: "General Checkup",
      doctor: "Dr. Olivia Martinez",
      notes: "Routine wellness exam",
    };
  },
  "Emergency Care": function (name, phone, date) {
    return {
      name: name,
      phone: phone,
      date: date,
      department: "Emergency Care",
      doctor: "Dr. Daniel Kim",
      notes: "Emergency care consultation",
    };
  },
};

function createPatientByDepartment(department, name, phone, date) {
  var factory = PatientFactoryByDepartment[department];
  if (factory) {
    return factory(name, phone, date);
  }
  return {
    name: name,
    phone: phone,
    date: date,
    department: department,
    doctor: "Any Available Specialist",
    notes: "General consultation",
  };
}

var patientMapped = createPatientByDepartment(
  "Cardiology",
  "Jane Smith",
  "(555) 111-2222",
  "2026-12-05",
);
console.log(
  "[Object Mapping Factory] Patient created:",
  patientMapped.name,
  "-",
  patientMapped.department,
);
factoryCreatedPatients.push(patientMapped);

// ----------------------------------------------------------------------------
// PATTERN 10: FACTORY WITH DICTIONARY/LOOKUP TABLE
// Feature: Retrieving medical services.
// How it works: A dictionary/lookup table maps service names to service
// objects. A factory function retrieves a service by name.
// Existing data used: Service names match the services shown on the page.
// ----------------------------------------------------------------------------
var serviceLookupTable = {
  "Emergency Care": {
    name: "Emergency Care",
    icon: "🚑",
    description: "Round-the-clock emergency medical services.",
  },
  Cardiology: {
    name: "Cardiology",
    icon: "❤️",
    description: "Advanced diagnostic and treatment options for heart health.",
  },
  Pediatrics: {
    name: "Pediatrics",
    icon: "👶",
    description:
      "Dedicated medical care for infants, children, and adolescents.",
  },
  Neurology: {
    name: "Neurology",
    icon: "🧠",
    description:
      "Comprehensive diagnosis and care for brain and nervous system disorders.",
  },
  Orthopedics: {
    name: "Orthopedics",
    icon: "🦴",
    description:
      "Specialized treatment for bone, joint, and muscular conditions.",
  },
  "General Checkup": {
    name: "General Checkup",
    icon: "🩺",
    description:
      "Routine wellness exams, preventive care, and health screenings.",
  },
};

function getMedicalServiceFromLookup(serviceName) {
  return serviceLookupTable[serviceName] || null;
}

var cardiologyService = getMedicalServiceFromLookup("Cardiology");
console.log(
  "[Lookup Table Factory] Service retrieved:",
  cardiologyService ? cardiologyService.name : "Not found",
);
if (cardiologyService) {
  factoryCreatedServices.push(cardiologyService);
}

// ----------------------------------------------------------------------------
// PATTERN 11: FACTORY WITH REGISTRATION
// Feature: Registering hospital departments.
// How it works: A factory maintains a private registry of department
// configurations. Departments are registered first, then created on demand.
// Existing data used: Department names match the appointment form <select>.
// ----------------------------------------------------------------------------
var DepartmentRegistrationFactory = (function () {
  var registry = {};
  return {
    register: function (departmentName, config) {
      registry[departmentName] = config;
    },
    create: function (departmentName) {
      var config = registry[departmentName];
      if (config) {
        return {
          department: departmentName,
          description: config.description,
          services: config.services,
          doctors: config.doctors,
        };
      }
      return {
        department: departmentName,
        description: "Registered department.",
        services: [],
        doctors: [],
      };
    },
  };
})();

// Register departments using existing department names.
DepartmentRegistrationFactory.register("Cardiology", {
  description: "Heart health and cardiovascular care.",
  services: ["ECG", "Cardiac Consultation"],
  doctors: ["Dr. Sarah Johnson"],
});
DepartmentRegistrationFactory.register("Pediatrics", {
  description: "Children's health and wellness care.",
  services: ["Well Child Visit", "Vaccinations"],
  doctors: ["Dr. Emily Davis"],
});

var registeredCardiology = DepartmentRegistrationFactory.create("Cardiology");
console.log(
  "[Registration Factory] Department registered:",
  registeredCardiology.department,
);
factoryCreatedDepartments.push(registeredCardiology);

// ----------------------------------------------------------------------------
// PATTERN 12: FACTORY WITH DEPENDENCY INJECTION
// Feature: Creating appointments using patient and doctor information.
// How it works: The factory receives patient and doctor objects as
// dependencies (parameters) and builds an appointment record from them.
// Existing data used: Patient and doctor records work with bookAppointment().
// ----------------------------------------------------------------------------
function createAppointmentWithDependencies(patient, doctor, appointmentDate) {
  var appointment = {
    patientName: patient.name,
    patientEmail: patient.email || "",
    patientPhone: patient.phone || "",
    department: patient.department || "General Checkup",
    doctor: doctor ? doctor.name : "Any Available Specialist",
    appointmentDate: appointmentDate,
    status: "Scheduled",
    createdAt: new Date(),
  };
  return appointment;
}

var appointmentDI = createAppointmentWithDependencies(
  newPatient,
  newDoctorSimpleFactory,
  "2026-12-10",
);
console.log(
  "[Dependency Injection Factory] Appointment for:",
  appointmentDI.patientName,
  "with",
  appointmentDI.doctor,
);
factoryCreatedAppointments.push(appointmentDI);

// ----------------------------------------------------------------------------
// PATTERN 13: FACTORY WITH CONFIGURATION
// Feature: Configuring doctor and service information.
// How it works: Factories accept a configuration object with defaults and
// overrides to create doctor or service records.
// Existing data used: Doctor and service shapes match existing records.
// ----------------------------------------------------------------------------
function createConfiguredDoctor(config) {
  var doctor = {
    name: config.name || "Unknown Doctor",
    specialization: config.specialization || "General Medicine",
    availability: config.availability || "Monday - Friday, 9am - 5pm",
  };
  return doctor;
}

function createConfiguredService(config) {
  var service = {
    name: config.name || "General Service",
    icon: config.icon || "🩺",
    description:
      config.description || "Medical service provided by CarePoint Hospital.",
  };
  return service;
}

var configuredDoctor = createConfiguredDoctor({
  name: "Dr. Anna Perez",
  specialization: "Gynecology",
  availability: "Monday - Thursday, 8am - 4pm",
});

var configuredService = createConfiguredService({
  name: "Physiotherapy",
  icon: "🦿",
  description: "Rehabilitation and physical therapy services.",
});

console.log(
  "[Configuration Factory] Doctor configured:",
  configuredDoctor.name,
);
console.log(
  "[Configuration Factory] Service configured:",
  configuredService.name,
);
factoryCreatedDoctors.push(configuredDoctor);
factoryCreatedServices.push(configuredService);

// ----------------------------------------------------------------------------
// PATTERN 14: FACTORY WITH PROTOTYPE
// Feature: Create doctor records based on a reusable doctor template.
// How it works: A prototype doctor object serves as a template. New doctor
// records are created from it using Object.create(), inheriting shared
// properties while allowing per-doctor overrides.
// Existing data used: Doctor shape matches the `doctors` array objects.
// ----------------------------------------------------------------------------
var doctorPrototype = {
  specialization: "General Medicine",
  availability: "Monday - Friday, 9am - 5pm",
  getSummary: function () {
    return this.name + " - " + this.specialization;
  },
};

function createDoctorFromPrototype(name, specialization, availability) {
  var doctor = Object.create(doctorPrototype);
  doctor.name = name;
  if (specialization) {
    doctor.specialization = specialization;
  }
  if (availability) {
    doctor.availability = availability;
  }
  return doctor;
}

var prototypeDoctor = createDoctorFromPrototype(
  "Dr. Maria Santos",
  "Dermatology",
  "Tuesday - Saturday, 10am - 6pm",
);

console.log(
  "[Prototype Factory] Doctor created:",
  prototypeDoctor.getSummary(),
);
factoryCreatedDoctors.push(prototypeDoctor);

// ----------------------------------------------------------------------------
// PATTERN 15: FACTORY WITH BUILDER PATTERN
// Feature: Build appointment records using information from the appointment form.
// How it works: An appointment builder collects form field values step by step
// (name, email, phone, department, doctor, date) and produces a complete
// appointment object ready to work with bookAppointment().
// Existing data used: Form fields #fullName, #email, #phone, #department,
// #doctor, #appointmentDate.
// ----------------------------------------------------------------------------
function AppointmentBuilder() {
  var appointment = {};

  return {
    setPatientName: function (name) {
      appointment.patientName = name;
      return this;
    },
    setPatientEmail: function (email) {
      appointment.patientEmail = email;
      return this;
    },
    setPatientPhone: function (phone) {
      appointment.patientPhone = phone;
      return this;
    },
    setDepartment: function (department) {
      appointment.department = department;
      return this;
    },
    setDoctor: function (doctor) {
      appointment.doctor = doctor;
      return this;
    },
    setDate: function (date) {
      appointment.appointmentDate = date;
      return this;
    },
    build: function () {
      appointment.status = appointment.status || "Scheduled";
      appointment.createdAt = new Date();
      return appointment;
    },
  };
}

function buildAppointmentFromFormFields() {
  var fullName = document.getElementById("fullName");
  var email = document.getElementById("email");
  var phone = document.getElementById("phone");
  var department = document.getElementById("department");
  var doctor = document.getElementById("doctor");
  var appointmentDate = document.getElementById("appointmentDate");

  if (!fullName || !department || !appointmentDate) {
    return null;
  }

  var appointment = new AppointmentBuilder()
    .setPatientName(fullName.value)
    .setPatientEmail(email ? email.value : "")
    .setPatientPhone(phone ? phone.value : "")
    .setDepartment(department.value)
    .setDoctor(doctor ? doctor.value : "Any Available Specialist")
    .setDate(appointmentDate.value)
    .build();

  factoryCreatedAppointments.push(appointment);
  return appointment;
}

var builtAppointment = buildAppointmentFromFormFields();
if (builtAppointment) {
  console.log(
    "[Builder Factory] Appointment built for:",
    builtAppointment.patientName,
  );
}

// ----------------------------------------------------------------------------
// PATTERN 16: FACTORY WITH SINGLETON
// Feature: Maintain a shared hospital information manager.
// How it works: A Singleton ensures only one HospitalInfoManager instance
// exists across the whole page. Factories and other code can request the same
// shared instance to read or update hospital-wide information.
// Existing data used: Mirrors the existing `hospitalInfo` object.
// ----------------------------------------------------------------------------
var HospitalInfoManager = (function () {
  var instance = null;

  function createInstance() {
    var hospital = {
      name: hospitalInfo.name,
      address: hospitalInfo.address,
      phone: "(555) 123-4567",
      hours: "Mon - Sun: 24/7 Open",
    };
    return {
      getName: function () {
        return hospital.name;
      },
      getAddress: function () {
        return hospital.address;
      },
      getPhone: function () {
        return hospital.phone;
      },
      getHours: function () {
        return hospital.hours;
      },
      setPhone: function (newPhone) {
        hospital.phone = newPhone;
      },
      setHours: function (newHours) {
        hospital.hours = newHours;
      },
    };
  }

  return {
    getInstance: function () {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

var hospitalManager = HospitalInfoManager.getInstance();
console.log("[Singleton Factory] Hospital:", hospitalManager.getName());
console.log("[Singleton Factory] Phone:", hospitalManager.getPhone());

// ----------------------------------------------------------------------------
// PATTERN 17: FACTORY WITH STRATEGY PATTERN
// Feature: Handle different appointment scheduling rules.
// How it works: Different scheduling strategies (e.g., "First Available",
// "Preferred Doctor", "Earliest Date") are encapsulated as separate strategy
// objects. A factory selects and applies the chosen strategy when creating an
// appointment.
// Existing data used: Works with appointment form fields and existing doctor
// records.
// ----------------------------------------------------------------------------
var schedulingStrategies = {
  "First Available": function (appointment) {
    appointment.schedulingRule = "First available slot";
    appointment.priority = "Normal";
    return appointment;
  },
  "Preferred Doctor": function (appointment) {
    appointment.schedulingRule = "Booked with preferred doctor";
    appointment.priority = "High";
    return appointment;
  },
  "Earliest Date": function (appointment) {
    appointment.schedulingRule = "Earliest available date";
    appointment.priority = "Urgent";
    return appointment;
  },
};

function createAppointmentWithStrategy(
  patientName,
  department,
  doctor,
  date,
  strategyName,
) {
  var appointment = {
    patientName: patientName,
    department: department,
    doctor: doctor,
    appointmentDate: date,
    status: "Scheduled",
    createdAt: new Date(),
  };

  var strategy = schedulingStrategies[strategyName];
  if (strategy) {
    appointment = strategy(appointment);
  } else {
    appointment.schedulingRule = "Standard scheduling";
    appointment.priority = "Normal";
  }

  return appointment;
}

var strategyAppointment = createAppointmentWithStrategy(
  "John Doe",
  "Cardiology",
  "Dr. Sarah Johnson",
  "2026-12-15",
  "Preferred Doctor",
);

console.log(
  "[Strategy Factory] Appointment rule:",
  strategyAppointment.schedulingRule,
);
factoryCreatedAppointments.push(strategyAppointment);

// ----------------------------------------------------------------------------
// PATTERN 18: FACTORY WITH DEPENDENCY INJECTION CONTAINER
// Feature: Manage shared hospital services and dependencies.
// How it works: A DI container holds shared hospital services (hospital info,
// doctor lookup, service lookup) and injects them into factories that need
// them, avoiding global lookups and keeping dependencies explicit.
// Existing data used: Reuses `hospitalInfo`, `doctors`, and `serviceLookupTable`.
// ----------------------------------------------------------------------------
var HospitalDIContainer = (function () {
  var container = {};

  container.register = function (name, factory) {
    container[name] = factory;
  };

  container.get = function (name) {
    if (typeof container[name] === "function") {
      return container[name](container);
    }
    return container[name];
  };

  // Register shared dependencies.
  container.register("hospitalInfo", function () {
    return hospitalInfo;
  });
  container.register("doctors", function () {
    return doctors;
  });
  container.register("serviceLookup", function () {
    return serviceLookupTable;
  });
  container.register("hospitalManager", function (c) {
    return c.get("hospitalInfo");
  });

  return container;
})();

var diDoctors = HospitalDIContainer.get("doctors");
var diService = HospitalDIContainer.get("serviceLookup");
console.log("[DI Container Factory] Doctors count:", diDoctors.length);
console.log(
  "[DI Container Factory] Cardiology service:",
  diService.Cardiology ? diService.Cardiology.name : "Not found",
);

// ----------------------------------------------------------------------------
// PATTERN 19: FACTORY WITH PLUGIN ARCHITECTURE
// Feature: Allow additional hospital departments or medical services to be
// registered.
// How it works: A plugin registry lets external code register new department
// or service plugins. A factory creates department/service records using the
// registered plugins, so new departments/services can be added without
// changing existing code.
// Existing data used: Department and service names match existing options.
// ----------------------------------------------------------------------------
var HospitalPluginRegistry = (function () {
  var plugins = {};

  return {
    registerDepartmentPlugin: function (departmentName, plugin) {
      plugins["dept:" + departmentName] = plugin;
    },
    registerServicePlugin: function (serviceName, plugin) {
      plugins["svc:" + serviceName] = plugin;
    },
    createDepartment: function (departmentName) {
      var plugin = plugins["dept:" + departmentName];
      if (plugin) {
        return plugin.create(departmentName);
      }
      return { department: departmentName, description: "General department." };
    },
    createService: function (serviceName) {
      var plugin = plugins["svc:" + serviceName];
      if (plugin) {
        return plugin.create(serviceName);
      }
      return { name: serviceName, description: "General service." };
    },
  };
})();

// Register a new department plugin (reuses existing department name).
HospitalPluginRegistry.registerDepartmentPlugin("Cardiology", {
  create: function (name) {
    return {
      department: name,
      description: "Heart and cardiovascular care (plugin).",
      services: ["ECG", "Stress Test", "Cardiac Consultation"],
      doctors: ["Dr. Sarah Johnson"],
    };
  },
});

// Register a new service plugin.
HospitalPluginRegistry.registerServicePlugin("Physiotherapy", {
  create: function (name) {
    return {
      name: name,
      icon: "🦿",
      description: "Rehabilitation and physical therapy (plugin).",
    };
  },
});

var pluginDept = HospitalPluginRegistry.createDepartment("Cardiology");
var pluginSvc = HospitalPluginRegistry.createService("Physiotherapy");

console.log("[Plugin Factory] Department:", pluginDept.department);
console.log("[Plugin Factory] Service:", pluginSvc.name);
factoryCreatedDepartments.push(pluginDept);
factoryCreatedServices.push(pluginSvc);

// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});
