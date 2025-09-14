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
    dateToday();
    submitBtn.setAttribute('disabled', '');
    deleteAll.setAttribute('hidden', '');
}

  document.addEventListener(RENDER_EVENT, () => {
        const uncompletedTasks = document.getElementById('todos');
        uncompletedTasks.innerHTML='';

    const createToDo = (toDoObject) => {
       const task = document.createElement('p');
       const date = document.createElement('p');
       const textContainer = document.createElement('div');
       const todoItemContainer = document.createElement('div');
       const container = document.createElement('div');
       const statusButton = document.createElement('div');
       
       statusButton.classList.add('status-btn');
       date.classList.add('date');
       textContainer.classList.add('inner');
       container.classList.add('items');
       todoItemContainer.classList.add('toDoItemContainer');

       task.innerText= toDoObject.task;
       date.innerText= toDoObject.timeStamps;
       statusButton.innerText='test';
       
       textContainer.append(task, date);
       container.append(textContainer);

       container.setAttribute('id', `todo-${toDoObject.id}`);
      
       todoItemContainer.append(container, statusButton);

       return todoItemContainer;
    }

        for(const toDoLists of todos) {
            const todoELement = createToDo(toDoLists);
            uncompletedTasks.append(todoELement);
        }
    });