// input field identification

const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const contact = document.getElementById('contact');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm_password');
const male = document.getElementById('male');
const female = document.getElementById('female');

// error field identification

const nameErr = document.getElementById('nameError');
const emailErr = document.getElementById('emailError');
const contactErr = document.getElementById('contactError');
const passwordErr1 = document.getElementById('passwordError1')
const passwordErr2 = document.getElementById('passwordError2');
const genderErr = document.getElementById('genderError');


// regex

const nameRegex = RegExp('^[A-Z][a-zA-Z]*(?: [A-Z][a-zA-Z]*)*$');
const emailRegex = RegExp('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$');
const contactRegex = RegExp('^[6-9][0-9]{9}$');
const passwordRegex = RegExp('^(?=.*?[A-Z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$');



// flag

let name_flag = false;
let mail_flag = false;
let contact_flag = false;


fullname.addEventListener('keyup', nameValidator);
function nameValidator() {
    let data = fullname.value;
    // console.log("Fullname", data)
    if (data.length < 1) {
        // console.error("Required field")
        nameErr.innerText = "*Required Field";
        name_flag = true;
    }
    else if (data.length < 3) {
        // console.error("Minimum 3 characters are required")
        nameErr.innerHTML = "<b>Minimum 3 characters are required</b>";
        name_flag = true;
    }
    else if (!nameRegex.test(data)) {
        nameErr.innerText = "Name should start with capital letter and only alphabets are allowed";
        name_flag = true;
    }
    else {
        // console.log("No error")
        nameErr.innerText = "";
        name_flag = false;
    }
}

email.addEventListener('keyup', mailValidator);
function mailValidator() {
    let data = email.value;
    // console.log("Email", data)
    if (data.length < 1) {
        emailErr.innerText = "*Required Field";
        mail_flag = true;
    }
    else if (!emailRegex.test(data)) {
        emailErr.innerText = "Email should start with alphabet, must contain @ and domain name";
        mail_flag = true;
    }
    else {
        emailErr.innerText = "";
        mail_flag = false;
    }
}

contact.addEventListener('keyup', contactValidator);
function contactValidator() {
    let data = contact.value;
    // console.log("Contact", data)
    if (data.length < 1) {
        contactErr.innerText = "*Required Field";
        contact_flag=true;
    }
    else if (!contactRegex.test(data)) {
        contactErr.innerText = "Phone number should start with 6-9 and contain only 10 digits";
        contact_flag=true;
    }
    else {
        contactErr.innerText = "";
        contact_flag=false;
    }
}

password.addEventListener('keyup', passwordValidate);
function passwordValidate() {
    let data = password.value;
    if (data.length < 1) {
        passwordErr1.innerText = "*Required Field"
    }
    else if (!passwordRegex.test(data)) {
        passwordErr1.innerText = "Password must contain:\n atleast one uppercase letter, \natleast one number, \natleast one special character, \nminimum 8 characters long"
    }
    else {
        passwordErr1.innerText = "";
    }
}

confirmPassword.addEventListener('keyup', passwordValidator);
function passwordValidator() {
    let data1 = confirmPassword.value;
    let data2 = password.value;
    if (data1.length < 1) {
        passwordErr2.innerText = "*Required Field"
    }
    else if (data1 !== data2) {
        passwordErr2.innerHTML = "<b>Password mismatch</b>"
    }
    else {
        passwordErr2.innerText = "";
    }
}

// male.addEventListener('keyup', genderValidator);
// function genderValidator() {
//     if (male.checked = false) {
//         genderErr.innerHTML = "<b>Please select gender value</b>"
//     }
//     else {
//         genderErr.innerText = "";
//     }
// }

/*

^    start
$    end
[]   character set
    [abcde]  [abcdXYZ1234!@#$]  [a-dX-Z1-4!@#$]
{}   length
     {4,9}  min 4, max 9
     {5,}   min 5, max infinite
     {6}    exact 6

+
*

*/

document.getElementById('regForm').addEventListener('submit', submitHandler);

function submitHandler(event) {
    event.preventDefault;
    nameValidator();
    mailValidator();
    contactValidator();

    console.log(name_flag, mail_flag, contact_flag)

    if (name_flag == true || mail_flag == true || contact_flag == true) {
        // alert("Data not submitted");
        return false;
    }
    else {
        return true;
    }
}
