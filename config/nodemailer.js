const nodemailer = require("nodemailer")
require('dotenv').config()

const Transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
})

const sendMail = async (to,subject,text)=>{
    try {
        await Transporter.sendMail({
            from:process.env.EMAIL_USER,
            to,
            subject,
            text
        })
        console.log(`Mail sent successfully ${to}`);
        
    } catch (error) {
        console.log("error occured in sending mail",error);
    }
}

module.exports = sendMail