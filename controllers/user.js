const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt = require("jsonwebtoken")


exports.signup = async(req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const user = new User({ 
            email: req.body.email,
            password: hashedPassword
        })
        await user.save();
        res.status(201).send({message: "Utilisateur enregistré"});
    } catch(e){
        console.error(e);
        res.status(500).send();
    }
};

exports.login = async(req, res) => {
    try {
        const user = await User.findOne({email: req.body.email});
        if(!user){
            res.status(401).send({message: "Erreur d'authentification"})
        } else {
            if(await bcrypt.compare(req.body.password, user.password)){
                 res.status(200).json({
                        userId: user._id,
                        token: jwt.sign(
                            { userId: user._id },
                            process.env.JWT,
                            { expiresIn: "24h" }
                        )
                    });
            } else{
                res.status(401).send({message: "Erreur d'authentification"})
            }
            
        }

    } catch (e) {
        console.error(e);
        res.status(500).send();
    }
};
