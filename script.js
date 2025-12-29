let todoArray=[ 
    {task:"i want to meet frnd",time:"10am"},
    {task:"i want to meet Ram pothineni",time:"12pm"},
    {task:"i want to go to movie",time:"3pm"},
    {task:"i want to eat snacks",time:"6pm"},
    {task:"i want to sleep",time:"10pm"}
];
function display(){
    let trs="";
    for(let ind in todoArray){
        trs+=`
        <tr>
            <td>${todoArray[ind].task}</td>
            <td>${todoArray[ind].time}</td>
            <td>
            <button onclick="deleteTask(${ind});">
            Delete</button>
            </td> 
            <td>
            <button onclick="editTask(${ind});"type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">Edit</button>
            </td>
        </tr> 
        `
    }
      document.getElementById("ref").innerHTML = `
    <table class="table table-bordered">
        <tr>
          <th>Task</th><th>Time</th><th>Delete</th><th>Edit</th>
        </tr>
      </thead>
      <tbody>
        ${trs}
      </tbody>
    </table>
  `;
}
display();
function deleteTask(index){
    let res=confirm("Are you sure to delete this task?");
    if(res==true){
        todoArray.splice(index,1);
        display();
    }
}

function addTask(e){
    e.preventDefault();
    let allforms=document.forms;
    let myform=allforms.addForm;
    let taskTextBoxElem=myform.taskTextBox;
    let timeTextBoxElem=myform.taskTimeBox;
    //form validation adding task
    let errorElem=document.getElementById("error");
    if(taskTextBoxElem.value==""){
        errorElem.innerText="Task cannot be empty";
        taskTextBoxElem.style.border="2px solid red";
        return;
    }
    if(timeTextBoxElem.value==""){
        errorElem.innerText="Time cannot be empty";
        timeTextBoxElem.style.border="2px solid red";
        return;
    }
    
    let obj={
        task:taskTextBoxElem.value,
        time:timeTextBoxElem.value
    }
    todoArray.push(obj);
    display();
    taskTextBoxElem.value = "";
    timeTextBoxElem.value = "";

}
let editTaskTextBoxElem = document.getElementById("editTaskTextBox");
let editTimeTextBoxElem = document.getElementById("editTimeTextBox");
let index=0;

function editTask(i){
    index=i;
    editTaskTextBoxElem.value=todoArray[i].task;
    editTimeTextBoxElem.value=todoArray[i].time;
}

function saveEdit(){
    let errorElem = document.getElementById("errorEdit");
    //form validation for editing task
    if (editTaskTextBoxElem.value == "") {
        errorElem.innerText = "Task cannot be empty";
        editTaskTextBoxElem.style.border = "2px solid red";
        return;
    }
    if (editTimeTextBoxElem.value == "") {
        errorElem.innerText = "Time cannot be empty";
        editTimeTextBoxElem.style.border = "2px solid red";
        return;
    }
    let obj={
        task:editTaskTextBoxElem.value,
        time:editTimeTextBoxElem.value
    }
    todoArray[index]=obj;
    display();
}
function removeError(e){
    e.target.style.border="2px solid black";
    document.getElementById("error").innerText = "";
    document.getElementById("errorEdit").innerText = "";
}

// prevent the modal from closing when edit validation fails
document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("exampleModal");

    modal.addEventListener("hide.bs.modal", function (e) {

        const editTask = document.getElementById("editTaskTextBox");
        const editTime = document.getElementById("editTimeTextBox");
        const errorElem = document.getElementById("errorEdit");

        // if task empty then stop closing
        if (editTask.value.trim() === "") {
            errorElem.innerText = "Task cannot be empty";
            editTask.style.border = "2px solid red";
            e.preventDefault();
            return;
        }

        // if time empty them stop closing
        if (editTime.value.trim() === "") {
            errorElem.innerText = "Time cannot be empty";
            editTime.style.border = "2px solid red";
            e.preventDefault();
            return;
        }
    });

});
