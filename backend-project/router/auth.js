const db = require('../conn');
const bcrypt = require('bcryptjs');
const middleRouter = require('./middleware/middleware');


const authRouter = require('express').Router()



authRouter.post('/register', async (req, res) => {
    const { username, email, password } = req.body
    try {
        if (!username || !email || !password) {
            return res.status(400).json({ error: "all field are required!!!!!" })
        }
        const [userEmail] = await db.query("SELECT * FROM users WHERE email=?", [email])
        if (userEmail.length > 0) {
            return res.status(409).json({ error: "email already exist!!!!!!!" })
        }

        const hashedPassword = await bcrypt.hash(password, 7)

        const sql = "INSERT INTO `users`( `username`, `email`, `password`) VALUES(?,?,?)";
        await db.query(sql, [username, email, hashedPassword])
        res.status(200).json({ message: "register are created success!!!!!!!!" })




     
    } catch (error) {


        res.status(500).json(error)

    }
})


   //login 


        authRouter.post('/login', async (req, res) => {
            const { email, password } = req.body
            try {
                if (!email || !password) {
                    return res.status(400).json({ error: "all field are required!!!!!" })

                }
                const [userEmail]=await db.query("SELECT * FROM users WHERE email=?", [email])
                if (userEmail.length ==0) {
                    return res.status(404).json({error:"email are not found"})
                    
                }
                const user =userEmail[0]

                //compare password

                const isMatch = await bcrypt.compare(password, user.password)
                if (!isMatch) {
                    return res.status(401).json({error:"invalid password!!"})
                    
                }

                //session
                   delete user.password
                req.session.users=user

                res.json({message:"welcome login and your dashboard!!!!!!!!!!!!", user:req.session.users})



            
            } catch (error) {
                res.status(500).json(error)

            }
        })






        // FORGOT PASSWORD
authRouter.post('/forgot-password', async (req, res) => {
    const { email } = req.body;

    try {
        if (!email) {
            return res.status(400).json({ error: "email is required" });
        }

        const [userEmail] = await db.query(
            "SELECT * FROM users WHERE email=?",
            [email]
        );

        if (userEmail.length === 0) {
            return res.status(404).json({ error: "Email not found" });
        }

        // simple reset link 
        const resetLink = `http://localhost:5177/reset-password?email=${email}`;

        res.status(200).json({
            message: "Reset link generated successfully",
            link: resetLink
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//reset

authRouter.post('/reset-password', async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ error: "all fields are required" });
        }

        const [userEmail] = await db.query(
            "SELECT * FROM users WHERE email=?",
            [email]
        );

        if (userEmail.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }


        const hashedPassword = await bcrypt.hash(password, 7);

        await db.query(
            "UPDATE users SET password=? WHERE email=?",
            [hashedPassword, email]
        );

        res.status(200).json({
            message: "Password updated successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



            //dashboard

                authRouter.get('/dashboard', middleRouter,(req,res)=>{
                    if (req.session.users) {
                          res.json({message:"welcome to your dash", user:req.session.users})
                    }
                  
                })

                authRouter.get('/logout', (req,res)=>{
                  req.session.destroy((err)=>{
                    if (err) {
                        res.status(500).json({error:"logout are not success!!!"})
                        
                    }

                   res.status(200).json({message:"logout are success!!!!"})
                  })
                })



module.exports = authRouter;