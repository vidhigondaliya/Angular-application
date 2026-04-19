const express = require('express')
const app = express()

//middlewares
app.use(express.static('taskApp'))
app.use(express.urlencoded())
app.use(express.json())

let tasks = [
    {studentid:'a1',studentname:'Submit Assignment',marks:78,clever:'no'}
  
]

// default page
app.get('/',(req,res)=>{
    res.sendFile(__dirname + "/taskApp/view.html")
})

// READ
app.get('/api/taskData',(req,res)=>{
    res.send(tasks)
})

// CREATE
app.post('/api/addStudent',(req,res)=>{
    const taskData = req.body
    tasks.push(taskData)
    res.json({message:'Student Added'})
})

// DELETE
app.delete('/api/deleteStudent/:id',(req,res)=>{
    let id = req.params.id
    let index = tasks.findIndex(t => t.studentid == id)

    if(index != -1){
        tasks.splice(index,1)
        res.json({message:'student Deleted'})
    } else {
        res.json({message:'student  Not Found'})
    }
})

// UPDATE
app.put('/api/updateStudent/:id',(req,res)=>{
    let id = req.params.id
    let updateStudent = req.body

    let index = tasks.findIndex(t => t.studentid== id)

    if(index != -1){
        tasks[index] = updateStudent
        res.json({message:'Student Updated'})
    } else {
        res.json({message:'Student Not Found'})
    }
})

app.listen(1000,()=>{
    console.log("Server is run")
})