import List from '../schema/todoSchema.js'
import { verifyJwt } from '../middleware/verifyJwt.js'
import User from '../schema/userSchema.js';
import mongoose from "mongoose";



export const list  = async (req,res,next) => {
    try{
        const userId = req.user.id;
        if(!userId) {
            return res.status(400).json({message : "Token issues!"})
        }

        const list = await List.findOne({user : userId});
            if (!list) {
      return res.status(200).json({ todos: [] });
    }

        const todos = list.todos;
    
        return res.status(200).json({todos})


    }catch(err) {
        next(err)
    }
}

export const addTodo = async (req,res,next) => {
    try{
        const userId = req.user.id;
        const {title} = req.body;
       

        if(!userId || !title) {
            return res.status(400).json({message : "Something Wrong"})
        }

        let list = await List.findOne({user : userId})
        if(!list) {
            list =  new List({
                user : userId,
                todos : []
            })
            await list.save();
        }

        const isDup = list.todos.find(todo => todo.title === title.toLowerCase())
        if(isDup) {
            return res.status(400).json({message : "Already Listed This List, Try Another One"})
        }
        const lowerTitle = title.toLowerCase();
         list.todos.push({title : lowerTitle});
         await list.save();
            const newList = list.todos;  // whole list
         return res.status(200).json({message : "List Added Successfully", newList})

    }catch(err) {
        next(err)
    }
}

export const updateTodo = async (req,res,next) => {
    try{
        const {title, id} = req.body;
        const userId = req.user.id;
        

         if(!userId || !title || !id) {
            return res.status(400).json({message : "Something Wrong"})
        }

        

        const exisit = await List.findOne({user : userId, "todos.title" : title.toLowerCase()})
        if(exisit) {
            return res.status(400).json({message : "Duplicate!"})
        }
        const lowerTitle = title.toLowerCase();
      const update=  await List.updateOne({user : userId, 'todos._id' : id} , {$set : {'todos.$.title' : lowerTitle}})
        
        return res.status(200).json({message : "List Updated Successfully",id ,title: lowerTitle })  // one updated todo


    }catch(err) {
        next(err)
    }
}

export const deleteTodo = async (req,res,next) => {
    try{

        const {id} = req.body;
        const userId = req.user.id;

         if(!userId || !id) {
            return res.status(400).json({message : "Something Wrong"})
        }

        const deleteList = await List.updateOne({user : userId }, {$pull : {todos : {_id : id}}})
        if(!deleteList) {
            return res.status(404).json({message : "List doesnt exists"})
        }

        
        return res.status(200).json({message : "List deleted Successfully" , id})

    }catch(err) {
        next(err)
    }
}


export const verifyTick = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
   
        const findList = await List.findOne(
            {
                user: userId,
                "todos._id": new mongoose.Types.ObjectId(id)
            },
            { "todos.$": 1 }
        );

        if (!findList || !findList.todos.length) {
            return res.status(404).json({ message: "Todo not found" });
        }

        const current = findList.todos[0].completed;

        await List.updateOne(
            {
                user: userId,
                "todos._id": new mongoose.Types.ObjectId(id)
            },
            {
                $set: { "todos.$.completed": !current }
            }
        );

        res.json({ success: true, id });

    } catch (err) {
        next(err);
    }
};


export const theme = async (req,res, next) => {

    try{
        const {theme} = req.body;
        const userId = req.user.id;
        
        if(!userId || !theme) {
            return res.status(400).json({message : "Something went wrong"})
        }

        const user = await User.findByIdAndUpdate(
            userId,
            { theme },
            { new: true }
            )
          if(!user) {
            return res.status(404).json({message : "User not found"})
          }
        res.status(200).json({theme : user.theme})

    }catch(err) {
        next(err)
    }
}