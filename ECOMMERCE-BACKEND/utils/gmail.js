const nodemailer=require('nodemailer')
require('dotenv').config()
//s1-create a transport          //app password -idkm mbgi efii vmne
let mail=async (email,username)=>{
let transporter=await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASS
    }
})

//compose a message
let message={
    from: process.env.GMAILUSER, // sender address
    to: email, // list of recipients
    subject: "Account creation", // subject line, // plain text body
    html: `Hi,${username} your account is created succesfully`, // HTML body
  }

  //s3send a mail
await transporter.sendMail(message)
console.log("email sent✅")
}
module.exports=mail

