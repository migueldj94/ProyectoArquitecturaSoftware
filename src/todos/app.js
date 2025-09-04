import html from "./app.html?raw";
import todoStore, { Filters } from '../store/todo.store.js';
import { renderTodos, renderPending } from './use-case';

const elementIds = {
    clearCompleted : '.clear-completed', 
    todoList : '.todo-list',
    newTodoInput : '#new-todo-input',
    todoFilters: '.filtro',
    pendingCountlabel : '#pending-count',
}
/**
 * 
 * @param {String} elementId 
 */

export const app  = (elementId) => {

    const displayTodos = () =>{
        const todos = todoStore.getTodos( todoStore.getCurrentFilter() );
        renderTodos( elementIds.todoList, todos );
        updatePendingCount();
    }

    const updatePendingCount = ()=> {
        renderPending(elementIds.pendingCountlabel);

    }
 
(() =>{
    const app = document.createElement('div');
    app.innerHTML = html;
    document.querySelector(elementId).append( app );
    displayTodos();



})();

// Referencias  html 
    // clear-completed
    const newDescriptionInput = document.querySelector(elementIds.newTodoInput);
    const todoListUL = document.querySelector(elementIds.todoList);
    const clearDeleteComplete = document.querySelector( elementIds.clearCompleted );
    const filterUL = document.querySelectorAll ( elementIds.todoFilters );
    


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

   clearDeleteComplete.addEventListener( 'click',() =>{

            todoStore.deleteCompleted();
            displayTodos();
   });

    filterUL.forEach( element => {
        
        element.addEventListener('click',(element) =>{
            filterUL.forEach(el => el.classList.remove ('selected'))
            element.target.classList.add('selected');

            switch(element.target.text){
                case  'Todos':
                    todoStore.setFilter( Filters.all )
                break;
                
                case  'Pendientes':
                    todoStore.setFilter( Filters.pending )
                break;

                case  'Completados':
                    todoStore.setFilter( Filters.completed )
                break;


            }

            displayTodos();

        })
         
    } )


}