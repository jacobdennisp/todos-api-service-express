const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const todoRoutes = require('./routes/todoRoutes');

const app=express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan('dev'));

app.use('/api/todos',todoRoutes);

app.get('/',(req,res)=>{
    res.json({
        success:true,
        message:'welcome to todo api',
        version:'1.0.0',
        endpoints:{
            getAllTodos : 'GET /api/todos',
            getTodoById : 'GET /api/todos/:id',
            createTodo : 'POST /api/todos',
            updateTodo : 'PUT /api/todos/:id',
            toggleTodo : 'PATCH /api/todos/:id/toggle',
            deleteTodo : 'DELETE /api/todos/:id',
            clearCompleted : 'DELETE /api/todos/completed/clear',
            getStats : 'GET /api/todos/stats',            
        }
    });
});

app.use((req,res,next)=>{
    res.status(404).json({
        success:false,
        message:'Route not found'
    });
});


app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).json({
        success:false,
        message:'Somthing went wrong!',
        error:process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

module.exports = app;