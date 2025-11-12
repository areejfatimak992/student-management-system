
class Student{
  constructor(name, roll, grade)
   {
    this.name=name;
    this.roll=roll;
    this.grade=grade;
   }
}

class StudentManager{    
  constructor(){
    this.students=this.loadFromLocalStorage();
    this.displayStudents();
  }

  addStudent(student){
    const exists=this.students.some(s=>s.roll===student.roll);
    if(exists)
   {
    alert("Student with this roll number already exists!");
      return;
    }
    this.students.push(student);
    this.saveToLocalStorage();
    this.displayStudents();
  }
  deleteStudent(roll){
    this.students=this.students.filter(s=>s.roll!== roll);
    this.saveToLocalStorage(); 
    this.displayStudents();
  }

  displayStudents(){
    const list=document.getElementById("studentList");
    list.innerHTML="";

    this.students.forEach(student=>{
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${student.name} (Roll: ${student.roll}) - Grade: ${student.grade}</span>
        <button class="delete-btn" onclick="manager.deleteStudent(${student.roll})">Delete</button>`;
list.appendChild(li);
    });
  }
  saveToLocalStorage() {
    const data = JSON.stringify(this.students);
    localStorage.setItem("students", data);
  }
   loadFromLocalStorage() {
    const data = localStorage.getItem("students");
    return data ? JSON.parse(data) : [];
  }
}



const manager=new StudentManager();


document.getElementById("addBtn").addEventListener("click", () => {
  const name=document.getElementById("name").value.trim();
  const roll=parseInt(document.getElementById("roll").value);
  const grade=document.getElementById("grade").value.trim();

  if(!name||!roll||!grade) 
    {
    alert("Please fill all fields!");
    return;
  }

  const student = new Student(name, roll, grade);
  manager.addStudent(student);


  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
  document.getElementById("grade").value = "";
});
//localStorage.setItem(key, value); save data to local storage
//let lastname = localStorage.getItem(key); read data from local storage
//localStorage.removeItem(key); remove data from local storage
//const myJSON = JSON.stringify(obj);convert in to a string