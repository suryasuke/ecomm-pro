import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Helper to read data
const readData = async () => {
    try {
        const data = await fs.readJson(DATA_FILE);
        return data;
    } catch (error) {
        console.error("Error reading data file:", error);
        return { products: [], users: [] };
    }
};

// Helper to write data
const writeData = async (data) => {
    try {
        await fs.writeJson(DATA_FILE, data, { spaces: 2 });
    } catch (error) {
        console.error("Error writing data file:", error);
    }
};

// --- API Endpoints ---

// 1. Products - Get/Search
app.get('/api/products', async (req, res) => {
    const { q } = req.query;
    const data = await readData();
    let products = data.products;

    if (q) {
        const query = q.toLowerCase();
        products = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }
    res.json(products);
});

// 2. Products - Add (Admin)
app.post('/api/products', async (req, res) => {
    const data = await readData();
    const newProduct = {
        ...req.body,
        id: 'p' + Date.now(),
        rating: req.body.rating || 0,
        reviews: req.body.reviews || 0
    };
    data.products.push(newProduct);
    await writeData(data);
    res.status(201).json(newProduct);
});

// 3. Products - Delete (Admin)
app.delete('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    const data = await readData();
    const initialLength = data.products.length;
    data.products = data.products.filter(p => p.id !== id);
    
    if (data.products.length === initialLength) {
        return res.status(404).json({ message: "Product not found" });
    }
    
    await writeData(data);
    res.json({ message: "Product deleted successfully" });
});

// 4. Users - Get all (Admin)
app.get('/api/users', async (req, res) => {
    const data = await readData();
    // Exclude passwords in production, but for this demo, we'll keep it simple
    res.json(data.users);
});

// 5. Users - Delete (Admin)
app.delete('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    const data = await readData();
    data.users = data.users.filter(u => u.id !== id);
    await writeData(data);
    res.json({ message: "User deleted successfully" });
});

// 6. Auth - Login
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const data = await readData();
    const user = data.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

// 8. Orders - Create
app.post('/api/orders', async (req, res) => {
    const data = await readData();
    const newOrder = {
        ...req.body,
        id: req.body.orderId || 'ORD-' + Date.now(),
        date: new Date().toISOString(),
        status: 'Completed' // Set as requested
    };
    data.orders.push(newOrder);
    await writeData(data);
    res.status(201).json(newOrder);
});

// 9. Orders - Get by User Email
app.get('/api/orders', async (req, res) => {
    const { email } = req.query;
    const data = await readData();
    let orders = data.orders;

    if (email) {
        orders = orders.filter(o => o.email === email);
    }
    res.json(orders);
});

// In-memory store for reset codes (temporary)
const resetCodes = {};

// 10. Forgot Password - Send Code
app.post('/api/forgot-password', async (req, res) => {
    const { email } = req.body;
    const data = await readData();
    const user = data.users.find(u => u.email === email);

    if (!user) {
        return res.status(404).json({ message: "User not found with this email" });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
    resetCodes[email] = { code, expires: Date.now() + 600000 }; // 10 min expiry

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS
        }
    });

    const mailOptions = {
        from: `"Store Support" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: "Your Password Reset Code",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 500px; padding: 20px; border: 1px solid #eee;">
                <h2 style="color: #dc2626; margin-bottom: 20px;">Secure Verification</h2>
                <p style="color: #334155; font-size: 16px;">Hello, <strong>${user.name}</strong>,</p>
                <p style="color: #64748b; line-height: 1.6;">A password reset was requested for your account. Please use the secure 6-digit verification code below to proceed.</p>
                
                <div style="background: #f8fafc; border: 2px dashed #cbd5e1; padding: 25px; text-align: center; font-size: 32px; font-weight: 800; letter-spacing: 12px; color: #dc2626; border-radius: 12px; margin: 30px 0;">
                    ${code}
                </div>

                <p style="color: #64748b; font-size: 13px; font-style: italic; border-top: 1px solid #f1f5f9; padding-top: 20px;">
                    This code is valid for <strong>10 minutes</strong>. If you did not request this, please secure your account immediately.
                </p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ message: "Verification code sent to email" });
    } catch (error) {
        console.error("Mailing error:", error);
        res.status(500).json({ message: "Failed to send email" });
    }
});

// 11. Forgot Password - Reset
app.post('/api/reset-password', async (req, res) => {
    const { email, code, newPassword } = req.body;
    const record = resetCodes[email];

    if (!record || record.code !== code || Date.now() > record.expires) {
        return res.status(400).json({ message: "Invalid or expired verification code" });
    }

    const data = await readData();
    const userIndex = data.users.findIndex(u => u.email === email);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    data.users[userIndex].password = newPassword;
    await writeData(data);
    
    delete resetCodes[email]; // Cleanup
    res.json({ message: "Password updated successfully" });
});

// 7. Checkout - Payment & Email
app.post('/api/checkout', async (req, res) => {
    const { email, orderId, totalAmount, itemsCount } = req.body;

    // Nodemailer Transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS
        }
    });

    const mailOptions = {
        from: `"STORE. Confirmation" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: `Order Confirmation - ${orderId}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                <h2 style="color: #dc2626; text-align: center;">Payment Successful!</h2>
                <p>Hello,</p>
                <p>Thank you for your purchase. We've received your order and are getting it ready to ship.</p>
                
                <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
                    <p><strong>Order ID:</strong> ${orderId}</p>
                    <p><strong>Total Amount:</strong> $${totalAmount.toFixed(2)}</p>
                    <p><strong>Items:</strong> ${itemsCount}</p>
                </div>

                <p>You can track your order status in your profile dashboard.</p>
                
                <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;">
                <p style="font-size: 12px; color: #888; text-align: center;">
                    This is an automated receipt. If you have any questions, please contact our support team.
                </p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: "Email sent" });
    } catch (error) {
        console.error("Error sending email:", error);
        res.status(500).json({ success: false, message: "Failed to send email" });
    }
});

app.listen(PORT, async () => {
    console.log(`Server running on http://localhost:${PORT}`);
    
    const mailConfig = {
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS
        }
    };

    console.log(`◇ SMTP Config: ${mailConfig.host}:${mailConfig.port} (User: ${mailConfig.auth.user})`);

    const transporter = nodemailer.createTransport(mailConfig);

    try {
        await transporter.verify();
        console.log("✔ Ready to send emails (SMTP Verified)");
    } catch (error) {
        console.error("✘ SMTP Verification Failed:", error.message);
    }
});
