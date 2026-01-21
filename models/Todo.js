let todos = [
    {id:1,text:'Learn Express',completed:true, createdAt:new DataTransfer('2024-01-15')},
    {id:2,text:'Learn React',completed:false, createdAt:new DataTransfer('2024-03-15')},
    {id:3,text:'Learn Mongo',completed:false, createdAt:new DataTransfer('2024-02-15')},
];

let nextId = 4;

class Todo {
    constructor(text){
        this.id=nextId++;
        this.text=text;
        this.completed=false;
        this.create
    }

    static findAll(filter = 'all'){
        let result = [...todos];

        switch(filter){    
            case 'active' :
                result = todos.filter(todo => !todo.completed);
                break;
            case 'completed' : 
                result = todos.filter(todo => todo.completed);
                break;
            default:
                result = [...todos]
        }
        return result.sort((a,b)=>new Date(b.createdAt) - new Date(a.createdAt))
    }

    static findById(id){
        return todos.find(todo=>todo.id===parseInt(id));
    }

    static create(text){
        const newTodo = new Todo(text);
        todos.push(newTodo);
        return newTodo;
    }

    static update(id,updates){
        const index = todos.findIndex(todo=>todo.id === parseInt(id));
        if(index === -1) return null;
        todos[index] = {...todos[index], ...updates};
        return todos[index];
    }

    static toggle(id){
        const todo= this.findById(id);
        if(!todo) return null;
        todo.completed = !todo.completed;
        return todo;
    }

    static delete(id){
        const index = todos.findIndex(todo=>todo.id === parseInt(id));
        if(index === -1) return false;
        todos.splice(index,1)
        return true;
    }

    static clearCompleted(){
        const completedCount = todos.filter(todo=>todo.completed).length;
        todos = todos.filter(todo=>!todo.completed);
        return completedCount;
    }

    static getStats(){
        const total = todos.length;
        const completed = todos.filter(todo=>todo.completed).length;
        const active = total - completed;
        return {total,active, completed};
    }

}

module.exports = Todo;