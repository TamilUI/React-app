import {createSlice} from '@reduxjs/toolkit';

const appleSlice = createSlice({

name:"FRIDGE",
initialState:{apples:5},
reducers:{
    addApple:(state)=>{
        state.apples += 1;
    },
    eatApple:(state)=>{
        state.apples -= 1;
    }
}

});

export const {addApple , eatApple} =appleSlice.actions;

export default appleSlice.reducer;