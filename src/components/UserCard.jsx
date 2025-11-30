export default function UserCard({ item, onView, onEdit, onDelete }) {
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{item.name}</h5>
        <p className="card-text mb-1">Email: {item.email}</p>
        <p className="card-text flex-grow-1">Phone: {item.phone}</p>

        <div className="mt-2 d-flex gap-2">
          <button className="btn btn-outline-dark btn-sm" onClick={onView}>
            View
          </button>
          <button className="btn btn-outline-primary btn-sm" onClick={onEdit}>
            Edit
          </button>
          <button className="btn btn-outline-danger btn-sm" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
