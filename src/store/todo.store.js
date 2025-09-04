import { todo } from '../todos/models/todo.js';

export const Filters = {
    all: 'all',
    completed: 'completed',
    pending: 'pending',
    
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
    loadStore();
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
    if (localStorage.getItem('state')){
    const {todos = [], filter = Filters.all} = JSON.parse( localStorage.getItem( 'state' ) );
    state.todos  = todos;
    state.filter = filter;
    }

    
}


const saveStateToLocalStorage = () =>{

    localStorage.setItem('state', JSON.stringify(state) );

}

const addTodo = (description) =>{
    if (!description) throw new Error(' debes completar la descripcion. ');

    state.todos.push(new todo(description) );

    saveStateToLocalStorage();
    

}

const toggleTodo = ( todoId ) =>{
    state.todos = state.todos.map( todo => { 

        if (todo.id === todoId ){
            todo.done = !todo.done;
        }

        return todo;
     } );

     saveStateToLocalStorage();
    
}

const deleteTodo = (todoId) =>{
    state.todos = state.todos.filter ( todo => todo.id !== todoId )


    saveStateToLocalStorage();
    
}

const deleteCompleted = () =>{
   state.todos = state.todos.filter ( todo => !todo.done )

    saveStateToLocalStorage();
    
}

const setFilter = (newFilters = Filters.all) =>{
    state.filter = newFilters;

     saveStateToLocalStorage();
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