import { useNavigate } from "react-router-dom";

export default function ServiceList({ title, data, serviceType, about }) {
  const navigate = useNavigate();

  return (
    <section className="service-list">
      <div className="provider-heading">
        <div>
          <span>Handpicked professionals</span>
          <h2>{title}</h2>
        </div>
        <p>{data.length} trusted providers available</p>
      </div>
      {about && <p className="service-about">{about}</p>}

      <div className="service-grid">
        {data.map((item, i) => (
          <div className="service-card" key={i}>
            {item.image && (
              <div className="provider-photo-wrap">
                <img className="provider-image" src={item.image} alt={item.name} />
                <div className="provider-rating"><span>★</span> {item.rating || "4.8"}</div>
              </div>
            )}
            <div className="service-card-body">
              <div className="provider-name-row">
                <div>
                  <p className="service-type">{serviceType}</p>
                  <h3>{item.name}</h3>
                </div>
                <span className="verified-badge">Verified</span>
              </div>
              <p className="provider-specialty">{item.specialty || "Professional event service"}</p>
              <div className="provider-meta">
                <div>
                  <span>Experience</span>
                  <strong>{item.experience || "5+ years"}</strong>
                </div>
                <div>
                  <span>Starting at</span>
                  <strong>₹{item.price}</strong>
                </div>
              </div>
              {item.phone && (
                <a className="provider-contact" href={`tel:${item.phone}`}>
                  <span>Call</span> {item.phone}
                </a>
              )}
              {item.email && (
                <a className="provider-email" href={`mailto:${item.email}`}>{item.email}</a>
              )}
            </div>

            <button
              className="btn-primary"
              onClick={() =>
                navigate("/booking", {
                  state: {
                    service: serviceType,
                    person: item,
                  },
                })
              }
            >
              Book {item.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}