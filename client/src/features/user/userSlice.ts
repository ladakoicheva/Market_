import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { ModeType } from "./types";
import { registerUser } from "../../api/users";
import { loginUser } from "../../api/users";
import { logout } from "../../api/users";
import { authorize } from "../../api/users";
import type { stateI } from "./types";
import type { AppDispatch, RootState } from "../../redux/store";
import { resetUserProducts } from "../product/productSlice";
import { getUserProductsData } from "../product/productSlice";
import type { userI } from "./types";
import type { SignInValues } from "../../components/SignInForm/types";
import type { SignUpValuesI } from "../../components/SignUpForm/types";
import { updateGetComplaints } from "../complaints/complaintsSlice";
import { getComplaintsData } from "../complaints/complaintsSlice";
import { UserRole } from "./types";
import { socketConnection } from '../../../socket/socket'
import type { typeResponseBad, typeResponseGood } from "../../api/types";
import { getErrorReq, getSuccessReq } from "../../helpers/responseHelpers";


const getUserData = (dispatch: AppDispatch, user: userI) => {
  dispatch(changeUserData(user));
  dispatch(getUserProductsData(user.id));

  if (user.role == UserRole.ADMIN) {
    dispatch(getComplaintsData())
  }

}

const resetStateLogout = (dispatch: AppDispatch ) => {

  dispatch(changeUserData(null));
  dispatch(resetUserProducts());
  dispatch(updateGetComplaints([]));
  localStorage.removeItem('token');

}


const initialState: stateI = {

  user: null,
  mode: ModeType.SIGN_UP,
  isLoadingApp: true

}
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    changeModeSignUp: (state) => {
      state.mode = ModeType.SIGN_UP;
    },
    changeModeSignIn: (state) => {
      state.mode = ModeType.SIGN_IN;
    },

    changeUserData: (state, action: PayloadAction<userI | null>) => {
      const data = action.payload;
      state.user = data;

      console.log('данные пользователя получили')

    },
    finishLoadingApp: (state) => {
      state.isLoadingApp = false;
      console.log('авторизация прошла')
    },


  }
})




export const registerUserData = createAsyncThunk<
  typeResponseGood<null>,//возвращаемое значение
  SignUpValuesI,//первый аргумент
  { dispatch: AppDispatch; rejectValue: typeResponseBad }//thunk config : dispatch,getState и тд
>(
  'user/registerUser',
  async (formData, { dispatch, rejectWithValue }) => {
    const res = await registerUser(formData);

    if (!res.ok) return rejectWithValue(res);

    dispatch(changeUserData(res.data.user));
    localStorage.setItem('token', res.data.token);

    return getSuccessReq(null);
  }
);

export const loginUserData = createAsyncThunk<
  typeResponseGood<null>,
  SignInValues,
  { dispatch: AppDispatch, rejectValue: typeResponseBad }
>(
  'user/loginUser',
  async (formData, { dispatch, rejectWithValue }) => {
    const res = await loginUser(formData);

    if (!res.ok) return rejectWithValue(res)


    dispatch(changeUserData(res.data.user));

    localStorage.setItem('token', res.data.token);
    return getSuccessReq(null);
  }

);

export const logoutUserData = createAsyncThunk<
  typeResponseGood<null>,
  void,
  { dispatch: AppDispatch; rejectValue: typeResponseBad }
>(
  'user/logoutUser',
  async (_, { dispatch, rejectWithValue }) => {
    const res = await logout();

    if (!res.ok) return rejectWithValue(res);

    resetStateLogout(dispatch)
   

  
    return getSuccessReq(null);
  }

);

export const authorizeUserData = createAsyncThunk<
  typeResponseGood<null>,
  void,
  { dispatch: AppDispatch; rejectValue: typeResponseBad; state: RootState }
>(
  'user/authorizeUser',
  async (_, { dispatch, rejectWithValue, getState }) => {
    try {
      const res = await authorize();

      if (!res.ok) {

        resetStateLogout(dispatch)

        return rejectWithValue(res);
      } else {
         getUserData(dispatch, res.data.user)

      }
     

      // 
      socketConnection(getState, dispatch, res.data.user)
      // 
      return getSuccessReq(null);
    } catch (error) {

      return rejectWithValue(getErrorReq(error));
    } finally {

      dispatch(finishLoadingApp());
    }
  }
);


export default userSlice.reducer;
export const { changeModeSignUp, changeModeSignIn, changeUserData, finishLoadingApp } = userSlice.actions;
