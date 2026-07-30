function generateCard() {

    let college = document.getElementById("college").value.trim();
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let course = document.getElementById("course").value.trim();
    let department = document.getElementById("department").value.trim();
    let blood = document.getElementById("blood").value.trim().toUpperCase();
    let phone = document.getElementById("phone").value.trim();
    let photo = document.getElementById("photo").files[0];
    if (college == "") {
        alert("College Name is required.");
        return;
    }


    let namePattern = /^[A-Za-z ]{3,40}$/;

    if (!namePattern.test(name)) {
        alert("Enter a valid Student Name (Only alphabets and spaces).");
        return;
    }

    let rollPattern = /^[A-Za-z0-9-]{3,15}$/;

    if (!rollPattern.test(roll)) {
        alert("Enter a valid Roll Number.");
        return;
    }

    if (course == "") {
        alert("Course is required.");
        return;
    }

    if (department == "") {
        alert("Department is required.");
        return;
    }

    let bloodPattern = /^(A|B|AB|O)[+-]$/;

    if (!bloodPattern.test(blood)) {
        alert("Enter a valid Blood Group (Example: A+, B-, AB+, O-).");
        return;
    }

    let phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        alert("Enter a valid 10-digit Mobile Number.");
        return;
    }

    if (!photo) {
        alert("Please upload your photo.");
        return;
    }

    let allowed = ["image/jpeg", "image/png", "image/jpg"];

    if (!allowed.includes(photo.type)) {
        alert("Only JPG, JPEG and PNG images are allowed.");
        return;
    }

    if (photo.size > 2 * 1024 * 1024) {
        alert("Image size should not exceed 2 MB.");
        return;
    }

    // Generate ID Card
    document.getElementById("cName").innerHTML = college;
    document.getElementById("sName").innerHTML = name;
    document.getElementById("sRoll").innerHTML = roll;
    document.getElementById("sCourse").innerHTML = course;
    document.getElementById("sDept").innerHTML = department;
    document.getElementById("sBlood").innerHTML = blood;
    document.getElementById("sPhone").innerHTML = phone;

    let reader = new FileReader();

    reader.onload = function (e) {
        document.getElementById("profile").src = e.target.result;
    };

    reader.readAsDataURL(photo);

    alert("ID Card Generated Successfully!");
}