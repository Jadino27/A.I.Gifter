
const { checkForInjection } = require('../database/checkForInjection');
const { connectToDatabase } = require('../database/connectionManager');
const mongoose = require('mongoose');
const RegisteredUser = require('../models/RegisteredUser');

async function register(req, res) 
{
    if(req.method === 'POST') {
        try {
            const db = await connectToDatabase(process.env.MONGODB_URI);
            const collection = db.collection("RegisteredUser");

            const email = await checkForInjection(req.body.email) ? "" : req.body.email;
            const password = await checkForInjection(req.body.password) ? "" : req.body.password;

            console.log(email);
            console.log(password);

            if(email === "" || password === "") {
                res.status(401).json({ message: "Invalid email or password." });
                return;
            }

            var user = await collection.findOne({ email: email });
            if(user) {
                res.status(401).json({ message: "User already exists." });
            } else {
                newUser = new RegisteredUser(
                {
                    password: password,
                    email: email,
                    role: "customer",
                });
                try
                {
                    await newUser.save()
                    .catch((err) => {
                        console.log(err);
                    });
                }
                catch(err)
                {
                    console.log(err);
                }
                

                user = await collection.findOne({ email: email });
                res.status(200).json({data: user},{message: "Registration successful!" });
            }
        } catch (error) {
            console.error("Error in /api/register:", error.response?.data || error.message);
            res.status(500).json({ message: "Internal Server Error", error: error.response?.data || error.message });
        }
    }
}

export default register;