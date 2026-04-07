import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import User from './models/User.js';
import Order from './models/Order.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✔ Connected to MongoDB'))
    .catch(err => console.error('✘ MongoDB Connection Error:', err));

process.on('unhandledRejection', (reason, promise) => {
    console.error('✘ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('✘ Uncaught Exception:', err);
});

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS
    }
});

app.get('/api/products', async (req, res) => {
    const { q } = req.query;
    try {
        let query = {};
        if (q) {
            const searchRegex = new RegExp(q, 'i');
            query = {
                $or: [
                    { name: searchRegex },
                    { category: searchRegex },
                    { description: searchRegex }
                ]
            };
        }
        const products = await Product.find(query);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/products', async (req, res) => {
    try {
        const newProduct = new Product({
            ...req.body,
            id: 'p' + Date.now(),
            rating: req.body.rating || 0,
            reviews: req.body.reviews || 0
        });
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.delete('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const deletedProduct = await Product.findOneAndDelete({ id });
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find({}, '-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await User.findOneAndDelete({ id });
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        const newUser = new User({
            id: 'u' + Date.now(),
            name,
            email,
            password,
            role: email === 'admin@store.com' ? 'admin' : 'user',
            status: 'Active',
            paymentMethods: []
        });

        await newUser.save();
        const { password: _, ...userWithoutPassword } = newUser.toObject();
        res.status(201).json(userWithoutPassword);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email, password });
        if (user) {
            const { password, ...userWithoutPassword } = user.toObject();
            res.json(userWithoutPassword);
        } else {
            res.status(401).json({ message: "Invalid credentials" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/orders', async (req, res) => {
    try {
        const newOrder = new Order({
            ...req.body,
            orderId: req.body.orderId || 'ORD-' + Date.now(),
            date: new Date().toISOString(),
            status: 'Completed'
        });
        await newOrder.save();

        const mailOptions = {
            from: `"STORE." <${process.env.GMAIL_USER}>`,
            to: newOrder.email,
            subject: `Order Confirmation - ${newOrder.orderId}`,
            html: `
                <div style="font-family: 'Arial', sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
                    <div style="background: #1e293b; padding: 30px; text-align: center; color: white;">
                        <h1 style="margin: 0; font-size: 28px; letter-spacing: 2px;">STORE.</h1>
                        <p style="margin: 10px 0 0; opacity: 0.8;">Order Confirmation</p>
                    </div>
                    <div style="padding: 40px;">
                        <h2 style="color: #0f172a; margin-top: 0;">Thank you for your order!</h2>
                        <p>Hi there,</p>
                        <p>We've received your order and are getting it ready for shipment. Here are the details:</p>
                        
                        <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin: 30px 0;">
                            <p style="margin: 0; font-size: 14px; color: #64748b;">Order Number</p>
                            <p style="margin: 5px 0 15px; font-weight: 600; font-size: 18px; color: #dc2626;">${newOrder.orderId}</p>
                            
                            <div style="border-top: 1px solid #e2e8f0; padding-top: 15px;">
                                <p style="margin: 0; font-size: 14px; color: #64748b;">Total Amount: <span style="color: #0f172a; font-weight: 600;">$${newOrder.totalAmount}</span></p>
                                <p style="margin: 5px 0 0; font-size: 14px; color: #64748b;">Items: <span style="color: #0f172a; font-weight: 600;">${newOrder.itemsCount} Items</span></p>
                            </div>
                        </div>

                        <p>We'll send you another email as soon as your order ships. In the meantime, you can track your order status in your profile.</p>
                        
                        <div style="text-align: center; margin-top: 40px;">
                            <a href="http://localhost:5173/profile" style="background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; display: inline-block;">View Order History</a>
                        </div>
                    </div>
                    <div style="background: #f1f5f9; padding: 20px; text-align: center; font-size: 12px; color: #94a3b8;">
                        <p style="margin: 0;">&copy; 2026 STORE. All rights reserved.</p>
                    </div>
                </div>
            `
        };

        transporter.sendMail(mailOptions).catch(err => console.error("✘ Order Email Failed:", err));

        res.status(201).json(newOrder);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.get('/api/orders', async (req, res) => {
    const { email } = req.query;
    try {
        let query = {};
        if (email) {
            query = { email };
        }
        const orders = await Order.find(query);
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const resetCodes = {};

app.post('/api/forgot-password', async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found with this email" });
        }

        const code = Math.floor(100000 + Math.random() * 900000).toString();
        resetCodes[email] = { code, expires: Date.now() + 600000 };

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
    } catch (error) {
        console.error("Forgot password error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

app.post('/api/reset-password', async (req, res) => {
    const { email, code, newPassword } = req.body;
    const record = resetCodes[email];

    if (!record || record.code !== code || Date.now() > record.expires) {
        return res.status(400).json({ message: "Invalid or expired verification code" });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.password = newPassword;
        await user.save();

        delete resetCodes[email];
        res.json({ message: "Password updated successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/chat', async (req, res) => {
    const { message, history } = req.body;
    try {
        const products = await Product.find({});
        const productsContext = products.map(p =>
            `${p.name} (${p.category}): $${p.price}. ${p.description.slice(0, 50)}...`
        ).join('\n');

        const systemPrompt = `You are the AI Assistant for "STORE.", a modern e-commerce platform. 
        Use the following product list to help users. If they ask about a product we have, give details. 
        If we don't have it, suggest something similar or say we don't carry it.
        Keep answers concise, professional, and friendly.
        
        Current Products:
        ${productsContext}
        
        Store Info: We offer free shipping over $50, 30-day returns, and 24/7 support.`;

        if (!process.env.GEMINI_API_KEY) {
            console.log("◇ GEMINI_API_KEY missing - Using Mock AI response");
            return res.json({
                response: "I'm currently in 'Demo Mode' because the API key isn't set, but I can see our " + products.length + " products! How can I help you navigate STORE. today?"
            });
        }

        try {
            const model = 'gemini-2.0-flash';
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [
                        { role: 'user', parts: [{ text: systemPrompt }] },
                        ...history.map(msg => ({
                            role: msg.role === 'user' ? 'user' : 'model',
                            parts: [{ text: msg.text }]
                        })),
                        { role: 'user', parts: [{ text: message }] }
                    ]
                })
            });

            const result = await response.json();

            if (!response.ok) {
                console.error(`✘ Gemini API Error (${response.status}):`, JSON.stringify(result, null, 2));
                throw new Error(`Gemini API returned ${response.status}`);
            }

            const aiResponse = result.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't process that. Can you try again?";
            console.log("✔ AI Response Received");
            res.json({ response: aiResponse });
        } catch (error) {
            console.error("✘ AI Chat Internal Error:", error.message);
            res.status(500).json({ response: "I'm having trouble connecting to the AI right now. Please check your API key in .env!" });
        }
    } catch (error) {
        console.error("Chat route error:", error);
        res.status(500).json({ response: "Internal server error" });
    }
});

app.listen(PORT, async () => {
    console.log(`Server running on http://localhost:${PORT}`);
    try {
        await transporter.verify();
        console.log("✔ Ready to send emails (SMTP Verified)");
    } catch (error) {
        console.error("✘ SMTP Verification Failed:", error.message);
    }
});
