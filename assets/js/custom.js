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
})
stlist.addEventListener("click", function(e){
    e.preventDefault();
    listdetail.style.display="block";
    registerdetail.style.display="none";
    stlist.classList.add("active");
    stregister.classList.remove("active");
})
// Student registration form validation

let students = [];
let editindex = null;
const formData = document.querySelector(".st-registerform");
const tbody = document.getElementById("st-tablecontent");
const cancelbtn = document.getElementById("cancelbtn");
const msg = document.getElementById("success-msg");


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
      
    const duplicate = students.some((s, index) =>{
        return s.id === studentId && index !==Number(editindex);
    }
            // s.id === studentId &&
            // index != editindex
    );

    if(duplicate){
        document.querySelector(".id-error").textContent =
            "Student ID already exists";
        return;
    }

    const student ={
        id: studentId,
        name: studentName,
        Email: studentEmail,
        classname: studentClass,
        contact : studentMobile,
        gender : selectGender,
        address : studentAddress
    };

    if(editindex !== null){
            students[editindex] = student;
            editindex = null;
            msg.textContent = "Student Record Updated successfully";
            document.querySelector(".st-update").textContent = "Register";
            document.querySelector("#Register").textContent = "Student Registration";   
    }else{
            students.push(student);
            msg.textContent = "Student Data Registered Successfully.";
    }
    setTimeout(()=>{
        msg.textContent="";
    },3000);  
        Savedata();
        renderTable();
        formData.reset(); 
        console.log(student);
}
cancelbtn.addEventListener("click", function(){
        formData.reset();
        editindex = null;

        document.querySelector(".st-update").textContent = "Register";
        document.querySelector("#Register").textContent = "Student Registration.";
    })

    
// to create table to show students records.
function renderTable(){
    if(students.length === 0){
        tbody.innerHTML = `
        <tr> <td colspan="5" class="st-norecord" style="text-align:center;">No Records Found.</td></tr>
        `;
        return;
    }
    tbody.innerHTML ="";
    students.forEach((student,index)=>{
        const trow = document.createElement("tr");
        trow.classList.add("flex");

        trow.innerHTML = `
            <td class="w-full min-w-25">${student.id}</td>
            <td class="w-full min-w-48">${student.name}</td>
            <td class="w-full min-w-28">${student.classname}</td>
            <td class="w-full min-w-20">${student.gender}</td>
            <td class="w-full min-w-54">${student.Email}</td>
            <td class="w-full min-w-48">${student.contact}</td>        
            <td class="w-full min-w-38"> 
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

    
    
// for vertical scrollbar in table.
    const wrapper = document.querySelector(".table-wrapper");

    if(students.length > 5){
        wrapper.style.maxHeight = "300px";
        wrapper.style.overflowY = "auto";
    }
    else{
        wrapper.style.maxHeight = "";
        wrapper.style.overflowY = "";
    }
}
// Edit and Delete functionality
tbody.addEventListener("click", handleAction);
function handleAction(e){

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
        editindex = Number[index];
        const student = students[index];

        document.querySelector("#stid").value = student.id;
        document.querySelector("#name").value = student.name;
        document.querySelector("#email").value = student.Email;
        document.querySelector("#stclass").value = student.classname;
        document.querySelector("#connumber").value = student.contact;
        document.querySelector("#address").value = student.address || "";
        
        const genderRadio = document.querySelector(`input[name="gender"][value="${student.gender}"]`);
        console.log(genderRadio);
        if(genderRadio){
            genderRadio.checked= true;
        }
        
        registerdetail.style.display = "block";
        listdetail.style.display = "none";
        
        stregister.classList.add("active");
        stlist.classList.remove("active");

        document.querySelector(".st-update").textContent="Update Record";
        document.querySelector("#Register").textContent="Edit Student Record";
         
        editindex = index;
    }
}

function Savedata(){
    localStorage.setItem("students", JSON.stringify(students));
}

function loaddata(){
    const data= localStorage.getItem("students");
    if(data){
        try{
            // students = data;
            students = JSON.parse(data);
        }catch(error){
            students = [];
        }

    }
    renderTable();
}
loaddata();