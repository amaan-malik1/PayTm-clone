import { userModel } from "../model/User.js";

export const updateInfo = async (req, res) => {
    const { firstName, lastName, password } = req.body;
    const userId = req.user._id;

    try {
        const updateUser = await userModel.findByIdAndUpdate({
            firstName,
            lastName,
            password,
            userId
        }).select("-password");

        res.status(200).json({ message: "User updated successfully", data: updateUser });
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ message: "Error updating user", error });
    }
}

export const bulkUserFilter = async (req, res) => {
    const filter = req.query.filter || " ";
    try {
        const userWithFilter = await userModel.find({
            $or: [
                { firstName: { $regex: filter } },
                { lastName: { $regex: filter } },
            ]
        });

        res.status(200).json({
            user: userWithFilter.map(user => ({
                firstName: user.firstName,
                lastName: user.lastName,
                _id: user._id
            }))
        });

    } catch (error) {
        console.error("Error fetching while filtering users:", error);
        res.status(500).json({ message: "Error fetching users", error });
    }
};
