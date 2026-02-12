import express from'express'
import bcrypt from 'bcrypt'
import cors from 'cors'
import pool from'./db.js'

const app=express()

app.use(cors({origin:'*'}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{

    res.status(200).json({message:"hii there"})

})


app.post('/user-login',async(req,res)=>{
    console.log("Line 19",req.body)
     
     const email=req.body.email
     const password=req.body.password
     const user=await pool.query(`select * from users where email='${email}'`)
     const passwordHashed=user[0][0].passwordHash
      console.log("Hashed password of original password",passwordHashed)

     const isPasswordCorrect= await bcrypt.compare(password,passwordHashed)
     console.log("Is password correct",isPasswordCorrect)
      if(isPasswordCorrect){
      res.status(200).json({userAuthenticated:true})}
      else{
        res.status(401).json({userAuthenticated:false})}
      }

)

app.post('/register',async(req,res)=>{
    console.log("Line 33",req.body)
     const name=req.body.name
     const email=req.body.email
     const password=req.body.password
     const passwordHashed= await bcrypt.hash(password,10)

     const newUser=await pool.query(`insert into users(name,email,passwordHash)values('${name}','${email}','${passwordHashed}')`)
     console.log(newUser)
     res.status(200).json({message:"New User registered succesfully"})
     console.log(passwordHashed)
})

app.listen(3000,()=>{
    console.log('server started running on port 3000');
})