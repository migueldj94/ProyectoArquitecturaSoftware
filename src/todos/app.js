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
    


// listeners - evento 

     newDescriptionInput.addEventListener('keyup',(event) => {
        if (event.key !== 'Enter') return; 

        if (event.target.value.trim().length === 0 ) return;

        todoStore.addTodo ( event.target.value ); 
        event.target.value = ''; 
        displayTodos();

     })

         // EVENTO ÚNICO para manejar clicks en la lista
    todoListUL.addEventListener('click', (event) => {
        const element = event.target.closest('[data-id]');
        
        // Si no hay elemento con data-id, salir
        if (!element) return;
        
        const todoId = element.getAttribute('data-id');
        
        // Verificar si es el botón de eliminar
        const isDestroyButton = event.target.classList.contains('destroy') || 
                               event.target.closest('.destroy');
        
        if (isDestroyButton) {
            // Eliminar todo
            console.log('Eliminando todo con ID:', todoId); // Debug
            todoStore.deleteTodo(todoId);
            displayTodos();
            return; // Importante: evitar que se ejecute el toggle
        }
        
        // Si no es el botón destroy, entonces es toggle
        todoStore.toggleTodo(todoId);
        displayTodos();
         

   });

}