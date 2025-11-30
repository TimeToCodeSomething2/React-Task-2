export default function ArticleCard({
                                      item,
                                      onView,
                                      onEdit,
                                      onDelete,
                                      onChangeColor,
                                    }) {
  const bg = item.color || "#e9ecef";
  const textColor = bg === "#000000" ? "#ffffff" : "#212529";

  return (
    <div
      className="card h-100 shadow-sm border-0"
      style={{ backgroundColor: bg, color: textColor }}
    >
      <div className="card-body" style={{ padding: "16px" }}>
        <h5 className="card-title text-truncate mb-2">{item.title}</h5>
        <p className="card-text mb-3" style={{ minHeight: "60px" }}>
          {item.body}
        </p>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={onView}>
            View
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={onChangeColor}
          >
            Change color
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
