export const InputToDo = () => {
    const inputToDo = document.getElementById('inputToDo');
    const submitBtn = document.getElementById('submit-btn');
    const deleteAll = document.getElementById('deleteAll');
    const emptyToDoStatus = document.getElementById('emptyMustToDoLists');

    submitBtn.classList.add('isNotActive');

    inputToDo.addEventListener('input', () => {
        const startTyping = inputToDo.value.length;
        if (startTyping > 0) {
            submitBtn.removeAttribute('disabled');
            deleteAll.removeAttribute('hidden');
            submitBtn.classList.remove('isNotActive');
            submitBtn.classList.add('isActive');
        } else {
            submitBtn.classList.add('isNotActive');
            submitBtn.classList.remove('isActive');
            submitBtn.setAttribute('disabled', '');
            deleteAll.setAttribute('hidden', '');
        }
    })

    deleteAll.addEventListener('click', () => {
        inputToDo.value = '';
        deleteAll.setAttribute('hidden', '');
        submitBtn.setAttribute('disabled', '');
        submitBtn.classList.add('isNotActive');
        submitBtn.classList.remove('isActive');
        inputToDo.focus();
    })

    submitBtn.addEventListener('click', () => {
        emptyToDoStatus.setAttribute('hidden', '');
    });
}