import { configureStore } from "@reduxjs/toolkit";
import auth from './userAuth'
import todo from './todoList'

export const store = configureStore({
    reducer: {
        userAuth : auth,
        todoAuth : todo
    }
})