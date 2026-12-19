import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role) {
        return res.json({ error: "All fields are required" });
    }

    const user = await userModel.findOne({ email });

    if (user) {
        return res.json({ error: "User already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        username,
        email,
        password: hashedPassword,
        role
    });

    return res.json({
        message: "User registered successfully",
        user: {
            username: newUser.username,
            email: newUser.email,
            role: newUser.role
        }
    });
};

export const loginUser = async (req, res) => {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
        return res.json({ error: "Enter all fields" });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.json({ error: "User not found" });
    }

    if (user.role !== role) {
        return res.json({ error: "Invalid role" });
    }

    const verified = await bcrypt.compare(password, user.password);

    if (!verified) {
        return res.json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET
    );

    return res.json({
        message: "Login successful",
        token,
        user: {
            username: user.username,
            email: user.email,
            role: user.role
        }
    });
};

export const getUserdetails = (req, res) => {
    return res.json({
        message: "Profile section"
    });
};
