import { useNavigate } from "react-router-dom";

const data = [
  { name: "Lakshmi Boutique", phone: "9111111111", price: 5000 },
  { name: "Fashion World", phone: "9222222222", price: 6500 },
  { name: "Designer Wear", phone: "9333333333", price: 8000 },
];

export default function Clothing() {
  const navigate = useNavigate();

  return (
    <div className="service">
      <h2>Clothing Services</h2>

      {data.map((p, i) => (
        <div className="card" key={i}>
          <h3>{p.name}</h3>
          <p>📞 {p.phone}</p>
          <p>💰 ₹{p.price}</p>

          <button
            onClick={() =>
              navigate("/booking", {
                state: {
                  service: "Clothing",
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