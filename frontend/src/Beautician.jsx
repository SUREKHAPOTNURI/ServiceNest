import { useNavigate } from "react-router-dom";

const data = [
  { name: "Surekha", phone: "9876543210", price: 500 },
  { name: "Divya", phone: "9876543211", price: 700 },
  { name: "Anitha", phone: "9876543212", price: 1000 },
];

export default function Beautician() {
  const navigate = useNavigate();

  return (
    <div className="service">
      <h2>Beautician Services</h2>

      {data.map((p, i) => (
        <div className="card" key={i}>
          <h3>{p.name}</h3>
          <p>📞 {p.phone}</p>
          <p>💰 ₹{p.price}</p>

          <button
            onClick={() =>
              navigate("/booking", {
                state: {
                  service: "Beautician",
                  person: p,
                },
              })
            }
          >
            Book Now
          </button>
        </div>
      ))}
    </div>
  );
}