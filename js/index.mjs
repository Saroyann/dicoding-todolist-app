import { dateToday } from "./modules/date.mjs";
import { InputToDo } from "./modules/inputToDo.mjs";
import { toDoLists } from "./modules/ToDoLists.mjs";

const submitBtn = document.getElementById('submit-btn'); 

document.addEventListener('DOMContentLoaded', () => {
    const submitForm = document.getElementById('form');

    InputToDo();
    dateToday();
        
    submitForm.addEventListener('submit', (event) => {
        event.preventDefault();
        submitBtn.classList.add('isNotActive');
        submitBtn.classList.remove('isActive');
        toDoLists();
    });
    
});
