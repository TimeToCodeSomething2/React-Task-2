import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchArticles = createAsyncThunk(
  "articles/fetchArticles",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    return data.map((item) => ({ ...item, color: null }));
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

const articleSlice = createSlice({
  name: "articles",
  initialState,
  reducers: {
    increaseShown(state) {
      state.shownCount += 3;
    },
    toggleViewMode(state) {
      state.viewMode = state.viewMode === 3 ? 2 : 3;
    },
    changeColor(state, { payload: id }) {
      const colors = ["#f8d7da", "#d1e7dd", "#cff4fc"];
      const item = state.data.find((x) => x.id === id);
      if (!item) return;
      const idx = colors.indexOf(item.color);
      item.color = colors[(idx + 1) % colors.length];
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
    addArticle(state, { payload }) {
      const lastId = state.data.length ? state.data[state.data.length - 1].id : 0;
      state.data.push({
        id: lastId + 1,
        title: payload.title,
        body: payload.body,
        color: null,
      });
    },
    updateArticle(state, { payload }) {
      const idx = state.data.findIndex((x) => x.id === payload.id);
      if (idx === -1) return;
      state.data[idx] = { ...state.data[idx], ...payload };
    },
    deleteArticle(state, { payload: id }) {
      state.data = state.data.filter((x) => x.id !== id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchArticles.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.data = payload;
      })
      .addCase(fetchArticles.rejected, (state, { error }) => {
        state.loading = false;
        state.error = error.message;
      });
  },
});

export const {
  increaseShown,
  toggleViewMode,
  changeColor,
  openModal,
  closeModal,
  addArticle,
  updateArticle,
  deleteArticle,
} = articleSlice.actions;

export default articleSlice.reducer;
