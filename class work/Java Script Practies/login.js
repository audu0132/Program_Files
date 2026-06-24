function submitForm() {
    let studentName = document.getElementById("studentName").value.trim();
    let regex = /^[A-Za-z]+$/;
    if (studentName === ""){
        document.getElementById("usernameError").innerHTML = "Please fill this field*";
        return false;
    } else if (!regex.test(studentName)) {
        document.getElementById("usernameError").innerHTML = "Username contains only alphabets (A-Z or a-z).*";
        return false;
    } else {
        document.getElementById("usernameError").innerHTML = "";
    }

    let idNo = document.getElementById("idNo").value.trim();
    if (idNo === ""){
        document.getElementById("IDError").innerHTML = "Please fill this field*";
        return false;
    } else {
        document.getElementById("IDError").innerHTML = "";
    }

    let email = document.getElementById("email").value.trim();
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === ""){
        document.getElementById("emailError").innerHTML = "Please fill this field*";
        return false;
    } else if (!emailRegex.test(email)) {
        document.getElementById("emailError").innerHTML = "Please enter a valid email address.*";
        return false;
    } else {
        document.getElementById("emailError").innerHTML = "";
    }

    let mobile = document.getElementById("mobile").value.trim();
    let mobileRegex = /^\d{10}$/;
    if (mobile === ""){
        document.getElementById("MobileError").innerHTML = "Please fill this field*";
        return false;
    } else if (!mobileRegex.test(mobile)) {
        document.getElementById("MobileError").innerHTML = "Please enter a 10-digit mobile number (0-9).*";
        return false;
    } else {
        document.getElementById("MobileError").innerHTML = "";
    }

    let address = document.getElementById("add").value.trim();
    if (address === ""){
        document.getElementById("AddressError").innerHTML = "Please fill this field*";
        return false;
    } else {
        document.getElementById("AddressError").innerHTML = "";
    }

    let password = document.getElementById("password").value.trim();
    if (password === ""){
        document.getElementById("PasswordError").innerHTML = "Please fill this field*";
        return false;
    } else {
        document.getElementById("PasswordError").innerHTML = "";
    }

    let courseChecked = false;
    document.getElementsByName('course').forEach((radio) => {
        if (radio.checked) {
            courseChecked = true;
        }
    });
    if (!courseChecked) {
        document.getElementById("CourseError").innerHTML = "Please select a course*";
        return false;
    } else {
        document.getElementById("CourseError").innerHTML = "";
    }

    let submit = document.getElementById(submit).value.trim();

    window.location.href = "./login2.html";
    alert("Your form has been successfully submitted.");
    return true;
}
