import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { getProductsApi } from "./productApi";
import axios from "axios";

const initialState = {
  products: [],
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      return await getProductsApi();
    } catch (error) {
      return thunkAPI.rejectWithValue("Failed to fetch products", error);
    }
  },
);

export const deleteProductClickByUser = createAsyncThunk(
  "products/deleteProductClickByUser",
  async (id, thunkAPI) => {
    try {
      await axios.delete(`https://dummyjson.com/products/${id}`);

      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Delete Product",
      );
    }
  },
);

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (productData, thunkAPI) => {
    try {
      const response = await axios.post(
        "https://dummyjson.com/products/add",
        productData,
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Create Product",
      );
    }
  },
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, productData }, thunkAPI) => {
    try {
      const response = await axios.put(
        `https://dummyjson.com/products/${id}`,
        productData,
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to Update Product",
      );
    }
  },
);

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteProductClickByUser.fulfilled, (state, action) => {
        state.loading = false;

        state.products = state.products.filter(
          (product) => product.id !== action.payload,
        );
      })

      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;

        state.products.unshift(action.payload);
      })

      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;

        state.products = state.products.map((product) =>
          product.id === action.payload.id ? action.payload : product,
        );
      });
  },
});

export default productSlice.reducer;
