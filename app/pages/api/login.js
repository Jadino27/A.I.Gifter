
const { checkForInjection } = require('../database/checkForInjection');
const { getDbConnection } = require('../database/connectionManager');

async function login(req, res)
{
  if(req.method === 'POST') {
    try {
        const db = await getDbConnection();
        const collection = db.collection("RegisteredUser");

        const email = await checkForInjection(req.body.email) ? "" : req.body.email;
        const password = await checkForInjection(req.body.password) ? "" : req.body.password;

        if(email === "" || password === "") {
            res.status(401).json({ message: "Invalid email or password." });
            return;
        }

        const user = await collection.findOne({ email: email });
        if(user) {
            if(user.password === password) {
              res.status(200).json({data: user},{ message: "Login successful!" });
            } else {
              res.status(401).json({ message: "Incorrect password." });
            }
        } else {
            res.status(401).json({ message: "User not found." });
        }
    } catch (error) {
    console.error("Error in /api/login:", error.response?.data || error.message);
    res.status(500).json({ message: "Internal Server Error", error: error.response?.data || error.message });
    }
  }
}

export default login;