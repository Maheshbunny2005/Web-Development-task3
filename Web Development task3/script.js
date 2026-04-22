// Dark Mode
function toggleMode(){
document.body.classList.toggle("dark");
}

// Task Manager
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

let list = document.getElementById("taskList");
list.innerHTML = "";

tasks.forEach((task,index)=>{
list.innerHTML += `
<li>
${task}
<button onclick="deleteTask(${index})">X</button>
</li>
`;
});

}

function addTask(){

let input = document.getElementById("taskInput");
let text = input.value.trim();

if(text==="") return;

tasks.push(text);
saveTasks();
renderTasks();
input.value="";
}

function deleteTask(index){
tasks.splice(index,1);
saveTasks();
renderTasks();
}

renderTasks();

// Notes
function saveNote(){

let note = document.getElementById("noteInput").value;
localStorage.setItem("note", note);

document.getElementById("savedNote").innerHTML = note;
}

document.getElementById("savedNote").innerHTML =
localStorage.getItem("note") || "";

// Weather API
async function getWeather(){

let city = document.getElementById("city").value;
let result = document.getElementById("weatherResult");

if(city===""){
result.innerHTML="Enter city name";
return;
}

result.innerHTML="Loading...";

try{

let res = await fetch(`https://wttr.in/${city}?format=3`);
let data = await res.text();

result.innerHTML = data;

}catch{

result.innerHTML="Unable to fetch weather";
}

}