import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'

export const showTodo = createAsyncThunk(
    '/list',
    async(_, {rejectWithValue, getState }) => {

        const token = getState().userAuth.token;
        console.log("TOKEN:", token)
        try{
            const res = await axios.get('http://localhost:3000/list',
           { headers : {Authorization: `Bearer ${token}`}
      },
        )
        return res.data;

        }catch(err) {
             return rejectWithValue(err.response?.data?.message || "Something error")
        }
    }
)

export const addTodo = createAsyncThunk(
    '/add',
    async (title, {rejectWithValue, getState }) => {
        const token = getState().userAuth.token;

        try{
            const res = await axios.post('http://localhost:3000/add',
                title,
                {headers : {Authorization : `Bearer ${token}`}}
            )
            return res.data;

        }catch(err) {
            return rejectWithValue(err.response?.data?.message || "Something error")
        }
    }
)

export const updateTodo = createAsyncThunk(
    '/updated',
    async({title, id} , {rejectWithValue, getState }) => {
        const token = getState().userAuth.token;
        try{
            const res = await axios.post('http://localhost:3000/updated', {title , id} , 
                {headers : {Authorization : `Bearer ${token}`}}
            )

            return res.data;
        }catch(err) {
            return rejectWithValue(err.response?.data?.message  || 'Something Error')
        }
    }
)

export const deleteTodo = createAsyncThunk(
    'delete',
    async(id , {rejectWithValue}) => {
            const token = getState().userAuth.token;
        try{
        const res = await axios.delete('http://localhost:3000/delete' , id , 
            {headers : {Authorization : `Bearer ${token}`}}
        )

        return res.data;
        }catch(err) {
            return rejectWithValue(err.response?.data?.message || "Something Wrong")
        }
    }
)


const todoAuth = createSlice({
    name : 'todo',
    initialState : {
         todos: [],
            loading: false,
         error: null
    },
    reducers : {},
    extraReducers : (builder) => {
        builder 
        .addCase(showTodo.pending , (state) => {
            state.loading = true
            state.error = null;
        })
        .addCase(showTodo.fulfilled , (state, action) => {
            state.loading = false;
            state.error = null;
            state.todos = action.payload.todos
            // state.todos.push(action.payload) one list cases 
        })
        .addCase(showTodo.rejected , (state, action) => {
            state.loading = false
            state.error = action.payload;
        })

        //add 
        .addCase(addTodo.pending , (state) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(addTodo.fulfilled, (state, action) => {
            state.loading = false
            state.error = null
            state.todos = action.payload.newList
        })
        .addCase(addTodo.rejected , (state, action) => {
            state.error = action.payload;
            state.loading = false;
        })

        // upadate
        .addCase(updateTodo.pending , (state) => {
            state.error = null;
            state.loading = true;
        })
        .addCase(updateTodo.fulfilled, (state, action) => {
            state.error = null;
            state.loading = false;
            state.todos.map(todo => todo._id ===action.payload._id ? {...todo , title : action.payload.title} : todo)
        })

        //delete
        .addCase(deleteTodo.pending , (state) => {
            state.error = null;
            state.loading = true;
            
        })
        .addCase(deleteTodo.fulfilled , (state, action) => {
            state.error = null;
            state.loading = false;
            state.todos.filter(todo => todo._id !== action.payload.id)
        })
        .addCase(deleteTodo.rejected , (state, action) => {
            state.error = action.payload;
            state.loading = false;
        })
    }
})

export const {todos , error , loading } = todoAuth.actions;
export default todoAuth.reducer;