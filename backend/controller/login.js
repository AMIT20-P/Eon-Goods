import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "user not found" });
        }

        const ismatch = await bcrypt.compare(password, user.password);//here password is the current password that user added
        if (!ismatch) {
            return res.status(401).json({ message: "invalid password" })
        }

        const token = jwt.sign({ id: user._id },
            process.env.JWT_SECRET, { expiresIn: "1d" }
        );
        res.status(200).json({
            message: "login successful",
            token: token
        });
    } catch (error) {
        res.status(500).json({ message: "something went wrong", error: error.message });
    }
}