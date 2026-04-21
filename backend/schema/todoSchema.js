import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  todos: [
    {
       _id: mongoose.Schema.Types.ObjectId,
      title: {
        type: String,
        required: true,
        trim: true
      },
      completed: {
        type: Boolean,
        default: false
      }
    }
  ]

}, { timestamps: true });


const List = mongoose.model("Todo", todoSchema)
export default List;
