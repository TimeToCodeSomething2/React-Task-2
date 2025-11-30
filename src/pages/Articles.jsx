import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchArticles,
  increaseShown,
  toggleViewMode,
  changeColor,
  openModal,
  closeModal,
  addArticle,
  updateArticle,
  deleteArticle,
} from "../slices/articleSlice";
import ArticleCard from "../components/ArticleCard";
import Modal from "../components/Modal";

function Articles() {
  const dispatch = useDispatch();
  const { data, shownCount, viewMode, loading, error, modal } = useSelector(
    (state) => state.articles
  );

  const [form, setForm] = useState({ title: "", body: "" });

  useEffect(() => {
    if (!data.length) {
      dispatch(fetchArticles());
    }
  }, [data.length, dispatch]);

  const visible = data.slice(0, shownCount);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modal.type === "add") {
      dispatch(addArticle(form));
    } else if (modal.type === "edit" && modal.item) {
      dispatch(updateArticle({ id: modal.item.id, ...form }));
    }
    dispatch(closeModal());
  };

  const handleDeleteConfirm = () => {
    if (modal.item) {
      dispatch(deleteArticle(modal.item.id));
    }
    dispatch(closeModal());
  };

  return (
    <div>
      <h2 className="mb-4">Article List</h2>

      <div className="d-flex justify-content-end align-items-center mb-4 gap-2">
        <button
          className="btn btn-primary"
          onClick={() => dispatch(toggleViewMode())}
        >
          {viewMode === 3 ? "Make big cards" : "Make small cards"}
        </button>
        <button
          className="btn btn-success"
          onClick={() => {
            setForm({ title: "", body: "" });
            dispatch(openModal({ type: "add" }));
          }}
        >
          Add Article
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <div className="row gy-4 gx-4">
        {visible.map((item) => (
          <div
            key={item.id}
            className={viewMode === 3 ? "col-md-4" : "col-md-6"}
          >
            <ArticleCard
              item={item}
              onView={() => dispatch(openModal({ type: "view", item }))}
              onChangeColor={() => dispatch(changeColor(item.id))}
              onEdit={() => {
                setForm({ title: item.title, body: item.body });
                dispatch(openModal({ type: "edit", item }));
              }}
              onDelete={() => dispatch(openModal({ type: "delete", item }))}
            />
          </div>
        ))}
      </div>

      {shownCount < data.length && (
        <div className="d-flex justify-content-center mt-4">
          <button
            className="btn btn-primary"
            onClick={() => dispatch(increaseShown())}
          >
            Show more
          </button>
        </div>
      )}

      {modal.open && (
        <Modal
          title={
            modal.type === "view"
              ? "Article Info"
              : modal.type === "add"
                ? "Add Article"
                : modal.type === "edit"
                  ? "Edit Article"
                  : "Delete Article"
          }
          onClose={() => dispatch(closeModal())}
        >
          {modal.type === "view" && modal.item && (
            <>
              <h4>{modal.item.title}</h4>
              <p>{modal.item.body}</p>
            </>
          )}

          {(modal.type === "add" || modal.type === "edit") && (
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  className="form-control"
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Body</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={form.body}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, body: e.target.value }))
                  }
                />
              </div>
              <button type="submit" className="btn btn-primary">
                {modal.type === "add" ? "Create" : "Update"}
              </button>
            </form>
          )}

          {modal.type === "delete" && modal.item && (
            <>
              <p>Do you really want to delete this article?</p>
              <button
                className="btn btn-danger me-2"
                onClick={handleDeleteConfirm}
              >
                Yes
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => dispatch(closeModal())}
              >
                No
              </button>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}

export default Articles;
