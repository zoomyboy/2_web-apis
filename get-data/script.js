function completeIcon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>`;
}

function uncompleteIcon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
    </svg>`;
}

fetch('https://jsonplaceholder.typicode.com/todos').then(async (res) => {
    (await res.json()).splice(1, 50).forEach(async todo => {
        let userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${todo.userId}`);
        let userData = await userResponse.json();

        let body = `<div class="${todo.completed ? 'bg-green-200' : 'bg-red-200'} flex space-x-3 items-center">
            <span>${(todo.completed ? completeIcon() : uncompleteIcon())}</span>
            <span class=" flex-grow text-gray-600">${todo.title}</span>
            <span class="text-sm text-gray-600">${userData.name}</span>
        </div>`;


        const todoEl = document.createElement('li');
        todoEl.innerHTML = body;

        document.querySelector('#todo-list').appendChild(todoEl);
    })
});