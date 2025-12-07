import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';

// Generate JWT Token
const generateToken = (user) => {
    return jwt.sign(
        { 
            userId: user._id,
            role: user.role,
            email: user.email,
            cardNumber: user.cardNumber
        },
        process.env.JWT_SECRET,
        { expiresIn: "30d" }
    );
};

// Generate unique 4-digit card number
const generateUniqueCardNumber = async () => {
    let number;
    let exists = true;

    while (exists) {
        number = Math.floor(1000 + Math.random() * 9000).toString();
        exists = await User.findOne({ cardNumber: number });
    }

    return number;
};

// REGISTER
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const cardNumber = await generateUniqueCardNumber();

        const user = await User.create({
            name,
            email,
            password,
            role,
            cardNumber
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            cardNumber: user.cardNumber,
            token: generateToken(user)
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// LOGIN
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            cardNumber: user.cardNumber,
            token: generateToken(user)
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
