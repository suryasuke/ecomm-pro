import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS
    }
});

console.log(`Testing with User: ${process.env.GMAIL_USER}`);
console.log(`Password Length: ${process.env.GMAIL_PASS?.length}`);

transporter.verify((error, success) => {
    if (error) {
        console.log("Verification Error:");
        console.log(error);
    } else {
        console.log("Server is ready to take our messages");
    }
    process.exit();
});
