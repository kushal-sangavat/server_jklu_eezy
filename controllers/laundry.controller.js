 import Laundry from '../models/laundry.model.js';
import User from '../models/user.model.js';

// ADMIN → Create Laundry Request
export const createLaundry = async (req, res) => {
    try {
        const { cardNumber, weight } = req.body;

        const user = await User.findOne({ cardNumber });

        if (!user) {
            return res.status(404).json({ message: "User with this card number not found" });
        }

        const data = await Laundry.create({
            cardNumber,
            userId: user._id,
            weight
        });

        res.status(201).json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// ADMIN → Get All Laundry
export const getAllLaundry = async (req, res) => {
    const list = await Laundry.find().sort({ createdAt: -1 });
    res.json(list);
};


// USER → Get My Laundry
export const getMyLaundry = async (req, res) => {
    const list = await Laundry.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(list);
};


// USER → Accept Request
export const acceptLaundry = async (req, res) => {
    const id = req.params.id;

    const data = await Laundry.findByIdAndUpdate(
        id,
        { status: "in-progress" },
        { new: true }
    );

    res.json(data);
};


// ADMIN → Mark Clothes Washed
export const markLaundryDone = async (req, res) => {
    const id = req.params.id;

    const data = await Laundry.findByIdAndUpdate(
        id,
        { status: "done", usedCount: 16 },
        { new: true }
    );

    res.json(data);
};


// USER → Pickup Completed
export const completeLaundry = async (req, res) => {
    const id = req.params.id;

    const data = await Laundry.findByIdAndUpdate(
        id,
        { status: "completed", usedCount: 32 },
        { new: true }
    );

    res.json(data);
};
