import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../helper/type';

interface userState {
  users: User[];
}
const initialState: userState = {
  users: [],
};
const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
      console.log('add action===', action);
    },
    deleteItem: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter(item => item.email !== action.payload);
    },
    updateItem: (state, action: PayloadAction<User>) => {
      const index = state.users.findIndex(
        user => user.email === action.payload.email,
      );
      console.log('update action=======', action);
      console.log('========', index);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },
  },
});
export const { addItem, deleteItem } = userSlice.actions;
export default userSlice.reducer;
