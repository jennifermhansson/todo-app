
// hämtar textfält där användaren skriver namnet på todon
const textInput = document.getElementById("taskInput");

// hämtar listan av todos
const taskList = document.getElementById("taskList");

//1. läs det som står i inputfält och lägger värdet i todoName
const addTask = () => {

  
 
  const todoName = textInput.value;

  if(!todoName) {
    alert("Vänligen ange något")
    return
  }

  // 2. skapar todo och lägger i en listItem (li), en p-tag för Name samt en ny div (todoContainer) för todon, en deleteButton och en checkbox
  const listItem = document.createElement("li");
  const name = document.createElement("p");
  const todoContainer = document.createElement("div");

  const deleteButton = document.createElement("button");
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";

  //  3. namnger todo (med vår input för todon) samt deleteButton (X)
  name.textContent = todoName;
  deleteButton.textContent = "X";

// 4. lägger till en funktion med onclick, som sen tar bort listItem från vår taskList

  deleteButton.onclick = () => {
    taskList.removeChild(listItem)
  }

  /*   deleteButton.addEventListener("click", () => {
    listItem.remove();
  }); */

  
  // 5.skapar en specifik div (buttonsRight) för högercentrerade knappar

  const buttonsRight = document.createElement("div")
  buttonsRight.appendChild(checkBox)
  buttonsRight.appendChild(deleteButton)

 //  6. skapar en class för todoContainer, buttonsRight och deleteButton som vi kan styla i css

  todoContainer.classList.add("todoContainer");
  buttonsRight.classList.add("buttonsRight");
  deleteButton.classList.add("deleteButton");


  // 7. lägg till todo i listan

  todoContainer.appendChild(name);
  todoContainer.appendChild(buttonsRight);
  listItem.appendChild(todoContainer);
  taskList.appendChild(listItem);

    //  8. rensar input fält
  textInput.value = "";

//   9. stryker över todo och ändrar färg när ikryssad

  checkBox.addEventListener("change", () => {
  if (checkBox.checked) {
    name.style.textDecoration = "line-through";
    name.style.color = "#373737ff"; 
  } else {
    name.style.textDecoration = "none";
    name.style.color = "black";
  }
});

};
