const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Auth / Login
// Auth / Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) return res.status(400).json({ error: "Token is required" });

        // Verify Google Token (Access Token Flow)
        // We use fetch to get user info from Google
        const googleResponse = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${token}`);

        if (!googleResponse.ok) {
            return res.status(401).json({ error: "Invalid Google Token" });
        }

        const googleUser = await googleResponse.json();
        const { email, name, picture, sub } = googleUser;

        let user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            // Create new user
            user = await prisma.user.create({
                data: {
                    email,
                    interests: JSON.stringify({})
                }
            });
        }

        // Return user data + session token if needed (here we just return user info)
        res.json({
            ...user,
            name, // Google name (not stored in DB currently, passing through)
            picture,
            interests: JSON.parse(user.interests || '{}'),
            token // Echo back the google token or issues a new JWT
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Update Interests
app.post('/api/user/interests', async (req, res) => {
    try {
        const { email, interests } = req.body;
        if (!email) return res.status(400).json({ error: "Email required" });

        const updated = await prisma.user.update({
            where: { email },
            data: {
                interests: JSON.stringify(interests)
            }
        });

        res.json({ ...updated, interests: JSON.parse(updated.interests) });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update interests' });
    }
});

// Get Data for Dropdowns
app.get('/api/branches', async (req, res) => {
    try {
        const branches = await prisma.branch.findMany({
            select: { code: true, name: true }
        });
        res.json(branches);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch branches' });
    }
});

app.get('/api/colleges', async (req, res) => {
    try {
        const colleges = await prisma.college.findMany({
            select: { code: true, name: true, district: true, type: true }
        });
        res.json(colleges);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch colleges' });
    }
});

// Main Predict Logic
app.post('/api/predict', async (req, res) => {
    try {
        const { cutoff, community, branches, district } = req.body;

        let userCutoff = parseFloat(cutoff);
        if (isNaN(userCutoff)) return res.status(400).json({ error: "Invalid Cutoff" });

        // Build where clause
        let where = {
            community: community || "OC",
            year: 2025 // Defaulting to latest seeded year
        };

        if (branches && branches.length > 0) {
            where.branch = {
                code: { in: branches }
            };
        }

        if (district) {
            where.college = {
                district: { contains: district } // SQLite distinct logic might differ but let's assume exact or contains
            };
        }

        // We want colleges around the user's cutoff. 
        // Showing colleges where UserCutoff >= CollegeCutoff (Safe)
        // And slightly above (Ambitious/Reach) e.g. up to +2 marks
        where.cutoff = {
            lte: userCutoff + 5 // Show matches up to 5 marks higher (Reach)
        };

        const predictions = await prisma.communityCutoff.findMany({
            where,
            include: {
                college: true,
                branch: true
            },
            orderBy: {
                cutoff: 'desc'
            },
            take: 100
        });

        // Add labels
        const results = predictions.map(p => {
            let label = 'Safe';
            const diff = p.cutoff - userCutoff;

            if (diff > 2) label = 'Reach';
            else if (diff > 0) label = 'Ambitious';
            else if (diff > -2) label = 'Match';
            else label = 'Safe';

            return {
                ...p,
                label
            };
        });

        res.json(results);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Prediction failed' });
    }
});

app.get('/', (req, res) => {
    res.send('Edu Nav API Running (SQLite)');
});

const startServer = async () => {
    try {
        await prisma.$connect();
        console.log('Connected to Database (SQLite)');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to connect to database', error);
        process.exit(1);
    }
};

startServer();
