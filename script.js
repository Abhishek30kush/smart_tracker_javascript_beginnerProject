let input=document.getElementById("taskInput");
let btn=document.getElementById("addBtn");
let list=document.getElementById("taskList");

btn.addEventListener("click", addTask);

function addTask(){
    if(input.value===""){
        alert ("Please enter a task");
    }
    let li=document.createElement("li");
    li.innerHTML=`${input.value}
        <button onClick="deleteTask(this)">Delete</button>`;


list.appendChild(li);
saveTask(input.value);
input.value="";
}

function deleteTask(btn){
    btn.parentElement.remove();
    updateStorage();
}

function saveTask(task){
    let tasks=JSON.parse(localStorage.getItem("tasks"))|| [];
    tasks.push(task);
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateStorage(){
    let tasks=[];
    document.querySelectorAll("li").forEach(li=>{
        tasks.push(li.firstChild.textContent.trim());
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

window.onload = ()=>{
    let tasks =JSON.parse(localStorage.getItem("tasks"))||[];
    tasks.forEach(task=>{
        let li=document.createElement("li");
        li.innerHTML=`${task} <button onClick=deleteTask(this)"> Delete</button>`;
        list.appendChild(li);
    });
};