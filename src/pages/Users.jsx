import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  increaseShown,
  toggleViewMode,
  openModal,
  closeModal,
  addUser,
  updateUser,
  deleteUser,
} from "../slices/userSlice";
import UserCard from "../components/UserCard";
import Modal from "../components/Modal";

function Users() {
  const dispatch = useDispatch();
  const { data, shownCount, viewMode, modal, loading, error } = useSelector(
    (s) => s.users
  );

  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (!data.length) {
      dispatch(fetchUsers());
    }
  }, [data.length, dispatch]);

  const visible = data.slice(0, shownCount);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modal.type === "add") {
      dispatch(addUser(form));
    } else if (modal.type === "edit" && modal.item) {
      dispatch(updateUser({ id: modal.item.id, ...form }));
    }
    dispatch(closeModal());
  };

  const handleDeleteConfirm = () => {
    if (modal.item) dispatch(deleteUser(modal.item.id));
    dispatch(closeModal());
  };

  return (
    <div>
      <h2 className="mb-4">Users</h2>

      <div className="d-flex justify-content-end mb-3 gap-2">
        <button
          className="btn btn-primary"
          onClick={() => dispatch(toggleViewMode())}
        >
          {viewMode === 3 ? "Make big cards" : "Make small cards"}
        </button>
        <button
          className="btn btn-success"
          onClick={() => {
            setForm({ name: "", email: "", phone: "" });
            dispatch(openModal({ type: "add" }));
          }}
        >
          Add User
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <div className="row g-3">
        {visible.map((item) => (
          <div
            key={item.id}
            className={viewMode === 3 ? "col-md-4" : "col-md-6"}
          >
            <UserCard
              item={item}
              onView={() => dispatch(openModal({ type: "view", item }))}
              onEdit={() => {
                setForm({
                  name: item.name,
                  email: item.email,
                  phone: item.phone,
                });
                dispatch(openModal({ type: "edit", item }));
              }}
              onDelete={() => dispatch(openModal({ type: "delete", item }))}
            />
          </div>
        ))}
      </div>

      {shownCount < data.length && (
        <div className="text-center mt-4">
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
              ? "User Info"
              : modal.type === "add"
                ? "Add User"
                : modal.type === "edit"
                  ? "Edit User"
                  : "Delete User"
          }
          onClose={() => dispatch(closeModal())}
        >
          {modal.type === "view" && modal.item && (
            <>
              <p>Name: {modal.item.name}</p>
              <p>Email: {modal.item.email}</p>
              <p>Phone: {modal.item.phone}</p>
            </>
          )}

          {(modal.type === "add" || modal.type === "edit") && (
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  className="form-control"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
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
              <p>Do you really want to delete this user?</p>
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

export default Users;
