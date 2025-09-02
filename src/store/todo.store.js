import { todo } from '../todos/models/todo.js';

const Filters = {
    all: 'all',
    completed: 'completed',
    pending: 'pending'
}


const state = {

    todos: [
        new todo('piedra del alma '),
        new todo('piedra del infinito '),
        new todo('piedra del tiempo '),
        new todo('piedra del monte '),
        new todo('piedra del mar '),
        new todo('piedra del arbol ')
    ],

    filter: Filters.all,
}

const initStore = () => {
    console.log(state);
    console.log('inicializado');
}


const getTodos = ( filter = Filters.all )=>{
    switch (filter) {
        case Filters.all:
            return [...state.todos];

        case Filters.completed:
            return state.todos.filter( todo => todo.done  );
        
        case Filters.pending:
            return state.todos.filter( todo => !todo.done  );

        default:
            throw new Error(`Option ${filter } filtro no valido.`)
            

    } 
}


const loadStore = () => {
    throw new Error(" No implementado ");

    
}

const addTodo = (description) =>{
    if (!description) throw new Error(' debes completar la descripcion. ');

    state.todos.push(new todo(description) );
    

}

const toggleTodo = ( todoId ) =>{
    state.todos = state.todos.map( todo => { 

        if (todo.id === todoId ){
            todo.done = !todo.done;
        }

        return todo;
     } );
    
}

const deleteTodo = (todoId) =>{
    state.todos = state.todos.filter ( todo => todo.id !== todoId )

    
}

const deleteCompleted = () =>{
   state.todos = state.todos.filter ( todo => todo.done )
    
}

const setFilter = (newFilters = Filters.all) =>{
    state.filter = newFilters;
}

const getCurrentFilter = () =>{
    return state.filter;
}





export default {
    addTodo,
    deleteCompleted,
    deleteTodo,
    getCurrentFilter,
    initStore,
    loadStore,
    setFilter,
    toggleTodo,
    getTodos
    
}