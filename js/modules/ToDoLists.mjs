import { dateToday } from "./date.mjs";
const RENDER_EVENT = 'render-todo';
const todos = [];
export const toDoLists = () => {
    const submitBtn = document.getElementById('submit-btn');
    const deleteAll = document.getElementById('deleteAll');
    const toDo = document.getElementById('inputToDo').value;
    const timeStamps = document.getElementById('date').value;

    const generateId = () => {
        return +new Date();
    }

    const generateToDoObj = (id, task, timeStamps, state) => {
        return {
                id,
                task,
                timeStamps,
                state
               }
    }

    const generateID = generateId();
    const toDoObj = generateToDoObj(generateID, toDo,timeStamps,false);

    
    todos.push(toDoObj);


    document.dispatchEvent(new Event(RENDER_EVENT));
    document.getElementById('inputToDo').value='';
    document.getElementById('date').value='';
    dateToday()
    submitBtn.setAttribute('disabled', '');
    deleteAll.setAttribute('hidden', '');
}

  document.addEventListener(RENDER_EVENT, () => {
        console.log(todos);
    });