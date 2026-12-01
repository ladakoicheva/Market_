
import type {  stateI } from "./types";
import { ActionTypes } from "./types";

export const reducer = <T extends {id?: number}>(
  state: stateI<T>, 
  action: { type: ActionTypes, payload: any}
): stateI<T> => {
  switch (action.type) {
    case ActionTypes.DELETE_PRODUCT: {
      return {
        ...state,
        data: {
          ...state.data,
          items: state.data.items.filter((p)=> p.id !== action.payload),
        },
      }

    }
    case ActionTypes.GET_PRODUCTS:
      return {
        ...state,
        data: {
          ...state.data,
          cursor: action.payload.cursor,
          isNext: action.payload.isNext,
          items: [...state.data.items, ...action.payload.products],
        },

      }
    case ActionTypes.GET_SEARCH:
      return {
        ...state,
        searchData: {
          ...state.searchData,
          cursor: action.payload.cursor,
          isNext: action.payload.isNext,
          items: action.payload.products,

        },

      }
    case ActionTypes.GET_NEXT_SEARCH:
      return {
        ...state,
        searchData: {
          ...state.searchData,
          cursor: action.payload.cursor,
          isNext: action.payload.isNext,
          items: [...state.searchData.items, ...action.payload.products],
        },
      }

    default:
      throw Error('Unknown action.');
  }
};
