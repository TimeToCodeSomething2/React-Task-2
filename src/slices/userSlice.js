import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk(
  "users/fetch",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    return await res.json();
  }
);

const initialState = {
  data: [],
  shownCount: 3,
  viewMode: 3,
  loading: false,
  error: null,
  modal: {
    open: false,
    type: null,
    item: null,
  },
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    increaseShown(state) {
      state.shownCount += 3;
    },
    toggleViewMode(state) {
      state.viewMode = state.viewMode === 3 ? 2 : 3;
    },
    openModal(state, { payload }) {
      state.modal.open = true;
      state.modal.type = payload.type;
      state.modal.item = payload.item || null;
    },
    closeModal(state) {
      state.modal.open = false;
      state.modal.type = null;
      state.modal.item = null;
    },
    addUser(state, { payload }) {
      const lastId = state.data.length
        ? state.data[state.data.length - 1].id
        : 0;
      state.data.push({ id: lastId + 1, ...payload });
    },
    updateUser(state, { payload }) {
      const idx = state.data.findIndex((x) => x.id === payload.id);
      if (idx !== -1) state.data[idx] = { ...state.data[idx], ...payload };
    },
    deleteUser(state, { payload: id }) {
      state.data = state.data.filter((u) => u.id !== id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.data = payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
        state.error = "failed to load";
      });
  },
});

export const {
  increaseShown,
  toggleViewMode,
  openModal,
  closeModal,
  addUser,
  updateUser,
  deleteUser,
} = userSlice.actions;

export default userSlice.reducer;
