import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import patientReducer from './slices/patientSlice';
// import doctorReducer from './slices/doctorSlice'; // Optional future slices
// import appointmentReducer from './slices/appointmentSlice'; // Optional

const store = configureStore({
  reducer: {
    auth: authReducer,
    patients: patientReducer,
    // doctors: doctorReducer,
    // appointments: appointmentReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
        serializableCheck: {
        // Ignore these action types
        ignoredActions: ['auth/login/fulfilled', 'auth/logout/fulfilled'],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['payload.timestamp', 'meta.arg'],
        // Ignore these paths in the state
        ignoredPaths: ['auth.user.lastLoginDate'],
      },
      }),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
