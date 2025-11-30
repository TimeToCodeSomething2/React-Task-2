import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPhotos,
  increaseShown,
  toggleViewMode,
  openModal,
  closeModal,
  addPhoto,
  updatePhoto,
  deletePhoto,
} from "../slices/photoSlice";
import Modal from "../components/Modal";
import PhotoCard from "../components/PhotoCard";

function Photos() {
  const dispatch = useDispatch();
  const { data, shownCount, viewMode, modal, loading, error } = useSelector(
    (s) => s.photos
  );

  const [form, setForm] = useState({ title: "", url: "" });

  useEffect(() => {
    if (!data.length) {
      dispatch(fetchPhotos());
    }
  }, [data.length, dispatch]);

  const visible = data.slice(0, shownCount);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (modal.type === "add") {
      dispatch(addPhoto(form));
    } else if (modal.type === "edit" && modal.item) {
      dispatch(updatePhoto({ id: modal.item.id, ...form }));
    }
    dispatch(closeModal());
  };

  const handleDeleteConfirm = () => {
    if (modal.item) {
      dispatch(deletePhoto(modal.item.id));
    }
    dispatch(closeModal());
  };

  return (
    <div>
      <h2 className="mb-4">Photos</h2>

      <div className="d-flex justify-content-end align-items-center mb-4 gap-2">
        <button
          className="btn btn-primary"
          onClick={() => dispatch(toggleViewMode())}
        >
          {viewMode === 3 ? "Make big cards" : "Make small cards"}
        </button>
        <button
          className="btn btn.success"
          onClick={() => {
            setForm({ title: "", url: "" });
            dispatch(openModal({ type: "add" }));
          }}
        >
          Add Photo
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
            <PhotoCard
              item={item}
              onView={() => dispatch(openModal({ type: "view", item }))}
              onEdit={() => {
                setForm({ title: item.title, url: item.url });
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
              ? "Photo"
              : modal.type === "add"
                ? "Add Photo"
                : modal.type === "edit"
                  ? "Edit Photo"
                  : "Delete Photo"
          }
          onClose={() => dispatch(closeModal())}
        >
          {modal.type === "view" && modal.item && (
            <>
              <img
                src={modal.item.url}
                alt={modal.item.title || "photo"}
                className="img-fluid mb-3"
              />
              <h5>{modal.item.title}</h5>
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
                <label className="form-label">Image URL</label>
                <input
                  className="form-control"
                  value={form.url}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, url: e.target.value }))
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
              <p>Do you really want to delete this photo?</p>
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

export default Photos;
