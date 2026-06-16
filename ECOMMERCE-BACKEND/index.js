const express=require('express')
const cors=require('cors')
let limiter=require('./middlewares/ratelimit')
let connection=require('./config/db')

//routes
let productroutes=require('./routes/productroute')
let authroutes=require('./routes/Authroute')
const app=express();

const port=process.env.PORT

//middlwares
app.use(cors())
app.use(limiter)
app.use(express.json())

app.use('/products',productroutes)
app.use('/auth',authroutes)





// app.get('/products',async (req,res)=>{
// try {
//   let allproducts= await products.find()
//   res.status(200).json(allproducts)
// } catch (error) {
//    res.json({msg:error.message}) 
// }
// })


// app.post('/products',async (req,res)=>{
//     try {
//        await products.create(req.body)
//        res.status(201).json({msg:"product saved"})
//     } catch (error) {
//         res.json({msg:error.message}) 
//     }
// })

// app.post('/bulkproducts',async (req,res)=>{
//     try {
//       await  products.insertMany(req.body)
//       res.status(201).json({msg:"products are saved"})
//     } catch (error) {
//         res.json({msg:error.message}) 
//     }
// })

// app.put('/products/:id',async (req,res)=>{
//     try {
//      let productid=req.params.id
//       await  products.findByIdAndUpdate(productid,req.body)
//             res.status(201).json({msg:"products is updated"})
//     } catch (error) {
//         res.json({msg:error.message}) 
//     }
// })

// app.delete('/products/:id',async (req,res)=>{
// try {
//     let productid=req.params.id
//    await products.findByIdAndDelete(productid)
//     res.status(201).json({msg:"products is deleted"})
// } catch (error) {
//    res.json({msg:error.message}) 
// }
// })

// //registration
// app.post('/register',async (req,res)=>{
// try {
//     const {username,password,email,role}=req.body
//     if(!username || !password || !email || !role)
//         return res.json({"msg":"missing fields"})
//     //check the user already exist or not
//  let checkuser= await users.findOne({username})
//  if(checkuser) return res.json({"msg":"user already exists"})
//  //hash the passwords
//   let hashpassword= await bcrypt.hash(password,10)
//    await users.create({username,password:hashpassword,email,role})

//  //generate a json web token
//  //payload,secretkey,expirydate       .sign()
//  let payload={username:username,emailadress:email,role:role}

//  let token=await jwt.sign(payload,secretkey,{expiresIn:'1hr'})

// res.json({"msg":"registration succesful",token})
// await mail(email,username)
// } catch (error) {
//     res.json(error.message)
// }
// })

// //login workflow
// app.post('/login',async (req,res,next)=>{
//  try {
//    const {username,password}=req.body
   
//    if(!username  || !password) return res.json({"msg":"missing fields"})
    
//    let checkuser=await users.findOne({username})
//    if(!checkuser) return res.status(201).json({"msg":"user not found"})

//   let ishashverified=await  bcrypt.compare(password,checkuser.password)
//   if(!ishashverified) return res.status(403).json({"msg":"username or password is wrong"})

//   //verify the token first
//  let token= req.headers.authorization.split(' ')[1]
//   let isvalid=await jwt.verify(token,secretkey)   
//   if(!isvalid) return res.json({"msg":"invalid token"})

//     res.json({msg:"login Succesfull"})

//  } catch (error) {
//     next(error.message)
//  }
// })





















app.listen(port,()=>{
    console.log(`server is running on ${port}`)
    connection();
})