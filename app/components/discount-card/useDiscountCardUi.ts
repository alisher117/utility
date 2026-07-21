"use client";

import { useEffect, useReducer } from "react";

type CardUiState = {
  isReady: boolean;
  isQrHighlighted: boolean;
  isSaved: boolean;
  isQrVisible: boolean;
};

type CardUiAction =
  | { type: "READY" }
  | { type: "TOGGLE_QR" }
  | { type: "SAVE" };

const initialState: CardUiState = {
  isReady: false,
  isQrHighlighted: false,
  isSaved: false,
  isQrVisible: false,
};

function cardUiReducer(state: CardUiState, action: CardUiAction): CardUiState {
  switch (action.type) {
    case "READY":
      return state.isReady ? state : { ...state, isReady: true };
    case "TOGGLE_QR":
      return {
        ...state,
        isQrVisible: !state.isQrVisible,
        isQrHighlighted: !state.isQrHighlighted,
      };
    case "SAVE":
      return state.isSaved ? state : { ...state, isSaved: true };
    default:
      return state;
  }
}

export function useDiscountCardUi() {
  const [state, dispatch] = useReducer(cardUiReducer, initialState);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      dispatch({ type: "READY" });
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return {
    ...state,
    saveToPhone: () => dispatch({ type: "SAVE" }),
    toggleQr: () => dispatch({ type: "TOGGLE_QR" }),
  };
}
