let toDoList = [
  { item: 'buy milk', dueDate: '9/10/2025' },
  { item: 'go to college', dueDate: '9/11/2025' }
];
displayItems();

function addTodo() {
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');
  let toDoItem = inputElement.value;
  let toDoDate = dateElement.value;
  toDoList.push({ item: toDoItem, dueDate: toDoDate });
  inputElement.value = '';
  dateElement.value = '';
  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector('.todo-container');
  let newHtml = '';
  for (let i = 0; i < toDoList.length; i++) {
    // let item = toDoList[i].item;
    // let dueDate = toDoList[i].dueDate;
    let { item, dueDate } = toDoList[i];
    newHtml += `
   
    <span>${item}</span>
    <span>${dueDate}</span>
    <button class="btn-delete" onclick = "toDoList.splice(${i} , 1); displayItems();" >Delete </button>
    
    `

  }
  containerElement.innerHTML = newHtml;
}