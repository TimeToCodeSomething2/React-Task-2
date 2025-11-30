import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPhotos = createAsyncThunk(
  "photos/fetch",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/photos");
    if (!res.ok) throw new Error("failed to load photos");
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

const photoSlice = createSlice({
  name: "photos",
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
    addPhoto(state, { payload }) {
      const lastId = state.data.length
        ? state.data[state.data.length - 1].id
        : 0;
      state.data.push({ id: lastId + 1, ...payload });
    },
    updatePhoto(state, { payload }) {
      const idx = state.data.findIndex((p) => p.id === payload.id);
      if (idx !== -1) {
        state.data[idx] = { ...state.data[idx], ...payload };
      }
    },
    deletePhoto(state, { payload: id }) {
      state.data = state.data.filter((p) => p.id !== id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPhotos.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.data = payload.map((p) => ({
          ...p,
          url: `https://picsum.photos/seed/${p.id}/300/150`,
          thumbnailUrl: `https://picsum.photos/seed/${p.id}/150/75`,
        }));
      });
  },
});

export const {
  increaseShown,
  toggleViewMode,
  openModal,
  closeModal,
  addPhoto,
  updatePhoto,
  deletePhoto,
} = photoSlice.actions;

export default photoSlice.reducer;
