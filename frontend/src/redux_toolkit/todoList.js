import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import { act } from "react";

export const showTodo = createAsyncThunk(
    '/list',
    async(_, {rejectWithValue, getState }) => {

        const token = getState().userAuth.token;
       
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
  async (id, { rejectWithValue, getState }) => {
    const token = getState().userAuth.token;

    try {
      const res = await axios.delete(
        'http://localhost:3000/delete',
        {
          headers: { Authorization: `Bearer ${token}` },
          data: { id }   
        }
      );

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Something Wrong")
    }
  }
)

export const handleTick = createAsyncThunk(
    '/tick', 
    async(id , {rejectWithValue , getState}) => {
        const token = getState().userAuth.token;
        

        try{
            const res = await axios.post(`http://localhost:3000/tick/${id}` , {},
                {headers : {Authorization : `Bearer ${token}`}}
            )
   
            return res.data;
        }catch(err) {
            console.log("TICK ERROR:", err)     
            return rejectWithValue(err.message || "Something error")
        }
    }
)

export const updateTheme = createAsyncThunk(
  '/theme',
  async (theme, { rejectWithValue, getState }) => {
    const token = getState().userAuth.token;

    try {
      const res = await axios.post(
        'http://localhost:3000/theme',
        { theme },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Internal Issues")
    }
  }
)


const todoAuth = createSlice({
    name : 'todo',
    initialState : {
         todos: [],
            loading: false,
         error: null,
         theme : 'light'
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
           
            state.todos = state.todos.map(todo => todo._id ===action.payload.id ? {...todo , title : action.payload.title} : todo)
        })

        //delete
        .addCase(deleteTodo.pending , (state) => {
            state.error = null;
            state.loading = true;
           
            
        })
        .addCase(deleteTodo.fulfilled , (state, action) => {
            state.error = null;
            state.loading = false;
            state.todos  = state.todos.filter(todo => todo._id !== action.payload.id)
        })
        .addCase(deleteTodo.rejected , (state, action) => {
            state.error = action.payload;
            state.loading = false;
        })

        //tick
        .addCase(handleTick.pending , (state) => {
            state.error = null;
        })
.addCase(handleTick.fulfilled, (state, action) => {
  
    const index = state.todos.findIndex(
        todo => todo._id.toString() === action.payload.id
    );
   
    if (index !== -1) {
        state.todos[index].completed = !state.todos[index].completed;
    }
})
       .addCase(handleTick.rejected , (state , action) => {
   
    state.error = action.payload
})

    //theme
        .addCase(updateTheme.pending , (state) => {
            state.error = null;
        })
        .addCase(updateTheme.fulfilled , (state, action) => {
                state.theme = action.payload.theme
        } )
    }
})

export const {todos , error , loading } = todoAuth.actions;
export default todoAuth.reducer;