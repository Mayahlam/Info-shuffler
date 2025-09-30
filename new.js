function fnameGenerator() {
    // let name1 = "Ziya";
    document.getElementById("demo").value = "Ziya"
}

//Firstnames Generator
let firstNames = ["Ziya", "Sumayyah", "Ayesha", "Hassan"];
let fname = 0;
function fnameGenerator() {
    //  document.getElementById("demo1").value = lastNme[0];
    document.getElementById("demo").value = firstNames[fname];
    fname++; 
    if (fname >= firstNames.length) {
        fname = 0;
    }
};

//Lastnames generator
let lastNames = ["Saka", "Adepoju", "Umar", "Olamilokun"];
let lname = 0;
function lnameGenerator() {
    document.getElementById("demo1").value = lastNames[lname];
    lname++
        if (lname >= lastNames.length) {
            lname = 0;
        }
};

//Emails Generator
let emails = ["ziyasaka03@gmail.com", "mayahlam05@gmail.com", "badmusrokibat2@gmail.com"];
let email = 0;
function emGen() {
    document.getElementById("demo2").value = emails[email];
    email++
    if (email >= emails.length) {
        email = 0;
    }
};

//Phone number generator
let phoneNums = ["08128012881", "07012345632", "08033903878", "08156743055"];
let pNum = 0;
function phoneGen() {
    document.getElementById("demo3").value = phoneNums[pNum];
    pNum++
    if (pNum >= phoneNums.length) {
        pNum = 0;
    }
};

// Save info
function saveForm() {
    const forms = document.getElementById("myForm");
    const formData = new FormData(forms);
    console.log(formData)
    const data = {};

    formData.forEach((value, key) => {
        data[key] = value;
    });
    localStorage.setItem("formData", JSON.stringify(data));
    localStorage.setItem("status", "saved");
    console.log("Saved Data:",
        localStorage.getItem("formData"));
    // console.log("saved!");
    // document.getElementById("demo4").innerHTML = "Saved!";
    // console.log(localStorage.getItem("formData"));
    // alert("saved!");
}

// const form = document.getElementById("myForm");
// form.addEventListener("submit", function(event)){
//     const fname = document.getElementById("demo").value;
//     const lname = document.getElementById("demo1").value;

//     const formData = {
//         fname,
//         lname
//     };

//     localStorage.setItem("formData", JSON.stringify(formData));
