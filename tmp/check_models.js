import dotenv from 'dotenv';
dotenv.config({ path: '../server/.env' });

async function checkModels() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
        console.error("GEMINI_API_KEY not found in .env");
        return;
    }
    
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
        const result = await response.json();
        console.log("AVAILABLE MODELS:");
        if (result.models) {
            result.models.forEach(m => console.log(`- ${m.name}`));
        } else {
            console.log("No models returned:", JSON.stringify(result, null, 2));
        }
    } catch (e) {
        console.error("Check failed:", e.message);
    }
}

checkModels();
