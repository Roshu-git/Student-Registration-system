// student registration and student list manage toggle between them

const stregister = document.getElementById("Register");
const stlist = document.getElementById("Records");
const registerdetail = document.getElementById("st-formsection");
const listdetail = document.getElementById("st-recordsection");

stregister.addEventListener("click", function(e){
    e.preventDefault();
    
    registerdetail.style.display="block";
    listdetail.style.display="none";

    stregister.classList.add("active");
    stlist.classList.remove("active")
    // list
})
stlist.addEventListener("click", function(e){
    e.preventDefault();
    listdetail.style.display="block";
    registerdetail.style.display="none";
    stlist.classList.add("active");
    stregister.classList.remove("active");
})
// Student registration form validation

// if(!studentgender){
//     error.textContent="Please select gender";
// }else{
//     error.textContent="";
// }
// table shows data
let students = [];
let editindex = null;
const formData = document.querySelector(".st-registerform");
const tbody = document.getElementById("st-tablecontent");


formData.addEventListener("submit", Handlesubmit);
function Handlesubmit(e){
    e.preventDefault();
    const studentId = document.getElementById("stid").value.trim();
    const studentName = document.getElementById("name").value.trim();
    const studentEmail = document.getElementById("email").value.trim();
    const studentClass = document.getElementById("stclass").value.trim();
    const studentMobile = document.getElementById("connumber").value.trim();
    const studentAddress = document.getElementById("address").value.trim();
    const studentgender = document.querySelector('input[name="gender"]:checked');
    const selectGender = studentgender ? studentgender.value : "" ;

    // Validation check
    const nameRegex = /^[A-Za-z ]+$/;
    const contactRegex = /^\d{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const idRegex = /^\d+$/;

    let isvalid = true;
    if(studentId === "" || !idRegex.test(studentId)){
        document.querySelector(".id-error").textContent = studentId === "" ? "Student Id required" : "Only numbers allowed";
        isvalid = false;
    }
    else{
        document.querySelector(".id-error").textContent = "";
    }

    if(studentName === "" || (!nameRegex.test(studentName))){
        document.querySelector(".name-error").textContent= studentName ==="" ? "Student name required." : "Name should contain only letters";
        isvalid = false;
    } else {
        document.querySelector(".name-error").textContent="";
    }   
    if(studentClass === "Select Class"){
        document.querySelector(".class-error").textContent = "Please select a class";
        isvalid = false;
    }
    else {
        document.querySelector(".class-error").textContent = "";
    }

    if(studentEmail === "" || (!emailRegex.test(studentEmail))){
        document.querySelector(".email-error").textContent = studentEmail === "" ? "Email is required" : "Please enter a valid email address";
        isvalid = false;
    } else{
        document.querySelector(".email-error").textContent="";
    } 

    if(studentMobile === "" || (!contactRegex.test(studentMobile))){
        document.querySelector(".con-error").textContent = studentMobile === "" ? "Contact number is required" : "Contact number must be exactly 10 digits";
        isvalid = false;
    } else{
        document.querySelector(".con-error").textContent="";
    }

    if(!studentgender){
        document.querySelector(".gender-error").textContent = "Please select a gender";
        isvalid = false;
    }else{
        document.querySelector(".gender-error").textContent="";
    } 

    if(studentAddress === ""){
        document.querySelector(".address-error").textContent = "Address is required";
        isvalid = false;
    } else{
        document.querySelector(".address-error").textContent=""
    }
    if(!isvalid){
        return;
    }
    console.log("registerd");
    // return isvalid;

        // success message show
    const msg = document.getElementById("sucess-msg");
    msg.textContent="Student Registered succesfully!";
    setTimeout(()=>{
        msg.textContent="";
    },3000);  
    formData.reset();  

    const student ={
        id: studentId,
        name: studentName,
        Email: studentEmail,
        // classname: studentClass,
        contact : studentMobile,
        // gender : selectGender,
        // address : studentAddress
    };

    students.push(student);
    console.log(student);


    if(editindex !== null){
        students[editindex] = student;
        editindex = null;
    }else{
        students.push(student)
    }
    Savedata();
    renderTable();
    // formData.reset();
}

function renderTable(){
    tbody.innerHTML ="";
    students.forEach((student,index)=>{
        const trow = document.createElement("tr");
        trow.classList.add("flex");

        trow.innerHTML = `
            <td class="w-full min-w-24">${student.id}</td>
            <td class="w-full min-w-48">${student.name}</td>
            <td class="w-full min-w-64">${student.Email}</td>
            <td class="w-full min-w-48">${student.contact}</td>
            
    
            <td class="w-full min-w-64"> 
                <button class="edit-btn" data-index="${index}">
                    <img src="assets/images/edit-icon.svg" alt="icon">
                    <span class="edit-text">Edit</span>
                </button>
                <button class="delete-btn" data-index="${index}">
                    <img src="assets/images/delete-icon.svg" alt="icon">
                    <span class="edit-text">Delete</span>
                </button>
            </td>
        `;
    tbody.appendChild(trow);
    });
}
// const del = document.querySelector(".delete-btn");
// del.addEventListener("click", handleAction);
tbody.addEventListener("click", handleAction);
function handleAction(e){
    // console.log("delete");

    const deleteBtn = e.target.closest(".delete-btn");
    const editBtn = e.target.closest(".edit-btn");

    if(deleteBtn) {
        console.log("delete");
        const index = deleteBtn.dataset.index;
        if (confirm("Delete this record")){
            students.splice(index,1);

            Savedata();
            renderTable();
        }
    }
    if(editBtn){
        console.log("edit");
        const index = editBtn.dataset.index;
        const student = students[index];

        document.querySelector("#stid").value = student.id;
        document.querySelector("#name").value = student.name;
        document.querySelector("#email").value = student.Email;
        document.querySelector("#stclass").value = student.classname;
        document.querySelector("#connumber").value = student.contact;
        document.querySelector("#address").value = student.address;
        // document.querySelector(`input[name="gender"][value="${student.gender}"]`).checked = true;
        editindex = index;
    }
}

function Savedata(){
    localStorage.setItem("students", JSON.stringify(students));
    
}
function loaddata(){
    const data= JSON.parse(localStorage.getItem("students"));
    if(data){
        students = data;
    }
    renderTable();
}
loaddata();
if(students.length>5){
    tbody.parentElement.style.maxHeight = "300px";
    tbody.parantElement.style.overflowY = "auto";
}