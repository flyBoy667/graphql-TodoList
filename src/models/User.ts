import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    login: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
})


const User = mongoose.model("User", UserSchema)

export default User