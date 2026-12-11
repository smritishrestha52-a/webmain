const express=require('express');const cors=require('cors');const app=express();app.use(cors());app.use(express.json());
let projects=[{id:1,title:'Web Programming Portfolio',description:'A responsive portfolio of weekly coursework.'},{id:2,title:'Interactive Forms Studio',description:'A React form with validation and skill tags.'},{id:3,title:'REST API Practice',description:'A collection of Express API exercises.'}];let messages=[];let nextMessageId=1;
app.get('/api/health',(req,res)=>res.json({status:'ok',message:'Portfolio API is running'}));
app.get('/api/projects',(req,res)=>res.json(projects));
app.get('/api/projects/:id',(req,res)=>{const p=projects.find(x=>x.id===Number(req.params.id));if(!p)return res.status(404).json({error:'Project not found'});res.json(p)});
app.post('/api/projects',(req,res)=>{const {title,description}=req.body;if(!title||!description)return res.status(400).json({error:'title and description are required'});const p={id:projects.length?Math.max(...projects.map(x=>x.id))+1:1,title,description};projects.push(p);res.status(201).json(p)});
app.post('/api/contact',(req,res)=>{const {name,email,message}=req.body;if(!name||!email||!message)return res.status(400).json({error:'name, email and message are required'});const entry={id:nextMessageId++,name,email,message,createdAt:new Date().toISOString()};messages.push(entry);res.status(201).json({message:'Contact message received',entry})});
app.listen(3000,()=>console.log('Capstone API: http://localhost:3000/api/health'));
