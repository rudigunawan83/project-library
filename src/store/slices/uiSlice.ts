import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface UiState {
  search: string
  category: string | null
}

const initialState: UiState = {
  search: "",
  category: null,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload
    },
    setCategory: (state, action: PayloadAction<string | null>) => {
      state.category = action.payload
    },
    resetFilters: (state) => {
      state.search = ""
      state.category = null
    },
  },
})

export const { setSearch, setCategory, resetFilters } = uiSlice.actions
export default uiSlice.reducer
