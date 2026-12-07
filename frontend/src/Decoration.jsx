import { useNavigate } from "react-router-dom";

const data = [
  { name: "Royal Decorations", phone: "9011111111", price: 15000 },
  { name: "Dream Events", phone: "9022222222", price: 18000 },
  { name: "Elite Decor", phone: "9033333333", price: 20000 },
];

export default function Decoration() {
  const navigate = useNavigate();

  return (
    <div className="service">
      <h2>Decoration Services</h2>

      {data.map((p, i) => (
        <div className="card" key={i}>
          <h3>{p.name}</h3>
          <p>📞 {p.phone}</p>
          <p>💰 ₹{p.price}</p>

          <button
            onClick={() =>
              navigate("/booking", {
                state: {
                  service: "Decoration",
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