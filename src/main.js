import './style.css'
import { app } from './todos/app';
import  todoStore   from './store/todo.store';

todoStore.initStore();


console.log('hola miguel ');

app('#app');