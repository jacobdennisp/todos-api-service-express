const app = require('./app');
const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`
        ====================================================
        ||               Started TODO API Server          ||
        ====================================================
        ||  LOCAL: http://localhost:${PORT}               ||
        ||  API  : http://localhost:${PORT}/api/todos     ||
        ====================================================
    `)
});