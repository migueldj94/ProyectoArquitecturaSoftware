import html from "./app.html?raw";
import todoStore from '../store/todo.store.js';
import { renderTodos } from "./use-case/render-todos.js";

const elementIds = {
    todoList : '.todo-list',
    newTodoInput : '#new-todo-input',
}
/**
 * 
 * @param {String} elementId 
 */

export const app  = (elementId) => {

    const displayTodos = () =>{
        const todos = todoStore.getTodos( todoStore.getCurrentFilter() );
        renderTodos( elementIds.todoList, todos );
    }
 
(() =>{
    const app = document.createElement('div');
    app.innerHTML = html;
    document.querySelector(elementId).append( app );
    displayTodos();



})();

// Referencias  html 

    const newDescriptionInput = document.querySelector(elementIds.newTodoInput);
    const todoListUL = document.querySelector(elementIds.todoList);
    const borrar = document.querySelector(elementIds.todoList);


// listeners - evento 

     newDescriptionInput.addEventListener('keyup',(event) => {
        if (event.key !== 'Enter') return; 

        if (event.target.value.trim().length === 0 ) return;

        todoStore.addTodo ( event.target.value ); 
        event.target.value = ''; 
        displayTodos();

     })

     todoListUL.addEventListener('click' , (event) => {
        const element = event.target.closest('[data-id]');
        todoStore.toggleTodo ( element.getAttribute('data-id') );
        displayTodos();

     });



         todoListUL.addEventListener('click' , (event) => {
            const isDestroyElemnt = event.target.className === 'destroy'
            const element = event.target.closest('[data-id]');
            if ( !element || !isDestroyElemnt ) return;

         
     });


}