import { dateToday } from "./modules/date.mjs";
import { InputToDo } from "./modules/inputToDo.mjs";
import { toDoLists } from "./modules/ToDoLists.mjs";

document.addEventListener('DOMContentLoaded', () => {
    const submitForm = document.getElementById('form');

    InputToDo();
    dateToday();
        
    submitForm.addEventListener('submit', (event) => {
        event.preventDefault();
        toDoLists();
    });
    
});
