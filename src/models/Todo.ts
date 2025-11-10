import mongoose, { Schema } from "mongoose";

const TodoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
})


const Todo = mongoose.model("Todo", TodoSchema)

export default Todo