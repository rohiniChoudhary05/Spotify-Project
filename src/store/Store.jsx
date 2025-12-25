import { configureStore } from '@reduxjs/toolkit'
import  AuthSlice  from '../feature/AuthSlice'
import  toggleSlice  from '../feature/ToggleSlice'

export const store = configureStore({
  reducer: {
    Auth: AuthSlice,
    Toggle: toggleSlice,
  },
})