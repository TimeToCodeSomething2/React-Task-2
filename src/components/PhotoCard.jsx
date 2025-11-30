export default function PhotoCard({ item, onView, onEdit, onDelete }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      {/* ключевой фикс: src, а не url */}
      <img
        src={item.url}
        alt={item.title || "photo"}
        className="card-img-top"
        style={{ objectFit: "cover", height: 150 }}
      />
      <div className="card-body d-flex flex-column" style={{ padding: "16px" }}>
        <h6 className="card-title mb-3">{item.title}</h6>

        <div className="mt-auto d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={onView}>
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
