import mongoose from "mongoose";
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: { type: String, require: true },
    firstName: { type: String, require: true },
    lastName: { type: String, require: true },
    email: { type: String, require: true, minLength: 5 },
    password: { type: String, require: true, minLength: 8 }
})

userSchema.pre('save', async function (next) {
    if (this.isModified("password")) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt)
        next();
    } catch (error) {
        next(error);
    }
})

export const userModel = mongoose.model('User', userSchema);

