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


// listeners - evento 

     newDescriptionInput.addEventListener('keyup',(event) => {
        if (event.keyCode !== 13) return;
     })


}