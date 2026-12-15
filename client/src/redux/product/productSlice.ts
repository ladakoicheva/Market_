import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { stateI } from "./types";
import { createProductOne } from "../../api/products";
import type { AppDispatch, RootState } from "../../redux/store";
import type { DeleteProductParams, productI } from "./types";
import { getUserProducts } from "../../api/users";
import { getCategories } from "../../api/products";
import { editProductOne } from "../../api/products";
import type { category } from "./types";
import type { productFormValues } from "../../components/ProductForm/types";
import type { typeResponseGood, typeResponseBad } from "../../api/types";
import { deleteProductOne } from "../../api/products";
import { getSuccessReq } from "../../helpers/responseHelpers";




const initialState: stateI = {
  editProduct: {
    isEdit: false, product: {
      imageType: "",
      name: "",
      category: "",
      price: 0,
      inStock: false,
      userID: null,
      id: 0
    }
  },
  products: [],
  categories: [],

}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {

    updateCreateProductOne: (state, action: PayloadAction<productI>) => {
      const newProduct = action.payload;
      state.products.push(newProduct);
    },
    updateGetUserProducts: (state, action: PayloadAction<productI[]>) => {
      state.products = action.payload
    },
    resetUserProducts: (state) => {
      state.products = []
    },
    updateGetCategories: (state, action: PayloadAction<category[]>) => {
      state.categories = action.payload
    },
    updateEditProduct: (state, action: PayloadAction<productI>) => {
      state.editProduct.isEdit = true;
      state.editProduct.product = action.payload;
    },
    updateDeleteProductOne: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },

    updateEditProductOne: (state, action: PayloadAction<productI>) => {
      state.editProduct.isEdit = false;
      const index = state.products.findIndex((p) => p.id === action.payload.id);

      state.products[index] = action.payload;

      state.editProduct.product = {
        imageType: '',
        name: "",
        category: "",
        price: 0,
        inStock: false,
        userID: null,
        id: 0
      };
    },
  }

})

export const getUserProductsData = createAsyncThunk<
  typeResponseGood<productI[]>,
  number,
  { dispatch: AppDispatch; rejectValue: typeResponseBad }
>(
  'products/getUserProducts',

  async (id, { dispatch, rejectWithValue }) => {
    const res = await getUserProducts(id)
    if (!res.ok) {
      return rejectWithValue(res);
    }
    dispatch(updateGetUserProducts(res.data));
    return getSuccessReq(res.data);
  },

)


export const createProductOneData = createAsyncThunk<
  typeResponseGood<productI>,
  productFormValues,
  { dispatch: AppDispatch; rejectValue: typeResponseBad}
>(
  'products/createProductOne',
  async (newProduct, { dispatch, rejectWithValue }) => {
    const res = await createProductOne(newProduct);

    if (!res.ok) {
      return rejectWithValue(res);
    }
    
    dispatch(updateCreateProductOne(res.data));
    return getSuccessReq(res.data);
  }
);


export const deleteProductOneData = createAsyncThunk<
  typeResponseGood<null>,
  DeleteProductParams,
  { dispatch: AppDispatch; rejectValue: typeResponseBad}
>(
  'products/deleteProductOne',
  async ({ id,imageType }
, { dispatch, rejectWithValue }) => {
    const res = await deleteProductOne({ id, imageType });

    if (!res.ok) {
      return rejectWithValue(res);
    }

    dispatch(updateDeleteProductOne(id));
    return getSuccessReq(null);
  }
);


export const editProductOneData = createAsyncThunk<
  typeResponseGood<productI>,
  productI,
  { dispatch: AppDispatch; state: RootState; rejectValue: typeResponseBad }
>(
  'products/editProductOne',
  async (newProduct, { dispatch, rejectWithValue }) => {

    const res = await editProductOne(newProduct);

    console.log(newProduct);
    if (!res.ok) {
      return rejectWithValue(res);
    }

    dispatch(updateEditProductOne(newProduct));
    return getSuccessReq(res.data);
  }
);

export const getCategoriesData = createAsyncThunk<
  typeResponseGood<category[]>,
  void,
  { dispatch: AppDispatch; rejectValue: typeResponseBad}
>(
  'products/getCategories',
  async (_, { dispatch, rejectWithValue }) => {
    const res = await getCategories();


    if (!res.ok) {
      return rejectWithValue(res);
    }

    dispatch(updateGetCategories(res.data));
    return getSuccessReq(res.data);
  }
);


export default productSlice.reducer;
export const {
  updateCreateProductOne,
  resetUserProducts,
  updateGetUserProducts,
  updateGetCategories,
  updateEditProduct,
  updateEditProductOne,
  updateDeleteProductOne
} = productSlice.actions