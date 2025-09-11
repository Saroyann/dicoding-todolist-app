export const InputToDo = () => {
    const inputToDo = document.getElementById('inputToDo');
    const submitBtn = document.getElementById('submit-btn');
    const deleteAll = document.getElementById('deleteAll');

    inputToDo.addEventListener('input', () => {
         const startTyping = inputToDo.value.length;
        if(startTyping > 0) {
            submitBtn.removeAttribute('disabled');
            deleteAll.removeAttribute('hidden');

        } else {
            submitBtn.setAttribute('disabled', '');
            deleteAll.setAttribute('hidden', '');
        }
    })

    deleteAll.addEventListener('click', () => {
        inputToDo.value='';
        deleteAll.setAttribute('hidden', '');
        submitBtn.setAttribute('disabled', '');
        inputToDo.focus();
    })
}