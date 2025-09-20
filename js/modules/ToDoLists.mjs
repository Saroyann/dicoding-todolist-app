import {
    dateToday
} from "./date.mjs";
const RENDER_EVENT = 'render-todo';
const todos = [];
let popupTImeOut;

const SAVED_EVENT = 'saved-todo';
const STORAGE_KEY = 'TODO_APPS';

const isStorageExist = () => {
    if(typeof (Storage) === undefined) {
        alert('browser anda tidak mendukung web storage');
        return false;
    }

    return true;
}

const saveData = () => {
    if (isStorageExist()) {
        const parsed = JSON.stringify(todos);
        localStorage.setItem(STORAGE_KEY, parsed);
        document.dispatchEvent(new Event(SAVED_EVENT));
    }
}


export const toDoLists = () => {
    const submitBtn = document.getElementById('submit-btn');
    const deleteAll = document.getElementById('deleteAll');
    const toDo = document.getElementById('inputToDo').value;
    const timeStamps = document.getElementById('date').value;

    const generateId = () => {
        return +new Date();
    }

    const generateToDoObj = (id, task, timeStamps, isCompleted) => {
        return {
            id,
            task,
            timeStamps,
            isCompleted
        }
    }

    const generateID = generateId();
    const toDoObj = generateToDoObj(generateID, toDo, timeStamps, false);
    todos.push(toDoObj);

    document.dispatchEvent(new Event(RENDER_EVENT));
    document.getElementById('inputToDo').value = '';
    document.getElementById('date').value = '';
    dateToday();
    submitBtn.setAttribute('disabled', '');
    deleteAll.setAttribute('hidden', '');
}

document.addEventListener(RENDER_EVENT, () => {
    const uncompletedTasks = document.getElementById('todos');
    const emptyMustToDoStatus = document.getElementById('emptyMustToDoLists');
    const emptyCompletedToDoStatus = document.getElementById('emptyCompletedToDoLists');
    const completedTask = document.getElementById('completedTodos');

    uncompletedTasks.innerHTML = '';
    completedTask.innerHTML = '';

    const createToDo = (toDoObject) => {
        const task = document.createElement('p');
        const date = document.createElement('p');
        const textContainer = document.createElement('div');
        const todoItemContainer = document.createElement('div');
        const container = document.createElement('div');
        const completedBUttonContainer = document.createElement('div');
        const checkButton = document.createElement('i');
        const trashButton = document.createElement('i');
        const undoButton = document.createElement('i');

        checkButton.classList.add('bi', 'bi-check-circle-fill');
        trashButton.classList.add('bi', 'bi-trash-fill');
        undoButton.classList.add('bi', 'bi-arrow-counterclockwise');

        completedBUttonContainer.append(undoButton, trashButton);

        date.classList.add('date');
        textContainer.classList.add('inner');
        container.classList.add('items');
        todoItemContainer.classList.add('toDoItemContainer');

        task.innerText = toDoObject.task;
        date.innerText = toDoObject.timeStamps;

        saveData();
        checkButton.addEventListener('click', () => {
            toDoObject.isCompleted = true;
            const emptyToDoStatus = document.getElementById('emptyMustToDoLists');
            const emptyCompletedToDoStatus = document.getElementById('emptyCompletedToDoLists');

            emptyToDoStatus.removeAttribute('hidden');
            emptyCompletedToDoStatus.setAttribute('hidden', '');
            document.dispatchEvent(new Event(RENDER_EVENT));
            saveData();
        });

        undoButton.addEventListener('click', () => {
            toDoObject.isCompleted = false;
            document.dispatchEvent(new Event(RENDER_EVENT));
            saveData();
        });

        trashButton.addEventListener('click', () => {
            const index = todos.findIndex(item => item.id === toDoObject.id);

            if (index !== -1) {
                todos.splice(index, 1);
            }
            document.dispatchEvent(new Event(RENDER_EVENT));
            saveData();
        });

        textContainer.append(task, date);
        container.append(textContainer);

        container.setAttribute('id', `todo-${toDoObject.id}`);

        if (!toDoObject.isCompleted) {
            todoItemContainer.append(container, checkButton);
        } else {
            todoItemContainer.append(container, completedBUttonContainer);
        }


        return todoItemContainer;
    }

    for (const toDoLists of todos) {
        const todoELement = createToDo(toDoLists);
        if (!toDoLists.isCompleted) {
            uncompletedTasks.append(todoELement);
        } else {
            completedTask.append(todoELement);
        }
    }

    const hasUncompleted = todos.some(todo => !todo.isCompleted);
    const hasCompleted = todos.some(todo => todo.isCompleted);

    if (!hasUncompleted) {
        emptyMustToDoStatus.removeAttribute('hidden');
    } else {
        emptyMustToDoStatus.setAttribute('hidden', '');
    }

    if (!hasCompleted) {
        emptyCompletedToDoStatus.removeAttribute('hidden');
    } else {
        emptyCompletedToDoStatus.setAttribute('hidden', '');
    }
});

const loadDataFromStorage = () => {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    let data = JSON.parse(serializedData);

    if(data !== null){
        for (const todo of data){
            todos.push(todo);
        }
    }

    document.dispatchEvent(new Event(RENDER_EVENT));
}

document.addEventListener('DOMContentLoaded', () => {
    if(isStorageExist()) {
        loadDataFromStorage();
    }
});

document.addEventListener(SAVED_EVENT, () => {
    const popupmsg = document.getElementById('popupmsg');

    if(!popupmsg) {
        return;
    }

    if(popupTImeOut){
        clearTimeout(popupTImeOut);
    }

    popupmsg.removeAttribute('hidden');

    popupTImeOut = setTimeout(() => {
        popupmsg.setAttribute('hidden', '');
    }, 2000);
})