let form = document.getElementById("form")
let allTasks = []

const validateForm = (event) => {
    event.preventDefault()

    let userInput = event.target.userinput

    allTasks.push(userInput.value);

    let display = document.getElementById("display")

    display.innerHTML = ""
    allTasks.forEach((task, index) => 
        display.innerHTML += `<li>${task}</li> 
        <button onclick = "deleteTask(${index})"> Delete</button>`
    );
    userInput.value = ""
    
};

const deleteTask = (index) => {
    allTasks.splice(index,1)

    let display = document.getElementById("display")
    display.innerHTML = ""
    
    allTasks.forEach((task,i) =>
        display.innerHTML += `<li>${task}</li>
        <button onclick = "deleteTask(${i})">Delete</button>`
    );
}



form.addEventListener('submit', validateForm)