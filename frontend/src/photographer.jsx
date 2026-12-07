import { useNavigate } from "react-router-dom";

const photographers = [
  {
    name: "Rahul",
    phone: "9876543213",
    price: 3000,
  },
  {
    name: "Arjun",
    phone: "9876543214",
    price: 4500,
  },
  {
    name: "Kiran",
    phone: "9876543215",
    price: 5000,
  },
];

export default function Photographer() {

  const navigate = useNavigate();

  const handleBooking = (person) => {
    navigate("/booking", {
      state: {
        service: "Photographer",
        person: {
          name: person.name,
          phone: person.phone,
          email: person.email || "notprovided@example.com",
          price: person.price,
        },
      },
    });
  };

  return (
    <div>
      <h2>Photographers</h2>

      {photographers.map((person, index) => (
        <div key={index}>
          <h3>{person.name}</h3>
          <p>Phone: {person.phone}</p>
          <p>Price: ₹{person.price}</p>

          <button onClick={() => handleBooking(person)}>
            Book Now
          </button>
        </div>
      ))}
    </div>
  );
}