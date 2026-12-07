import ServiceList from "../components/ServiceList";
import servicesData from "../serviceData";
import "../styles/App.css";

export default function Decoration() {
  return (
    <div className="service-page">
      <div className="service-header service-header-decoration">
        <span className="service-label">Decoration</span>
        <h1>Event Decoration Specialists</h1>
        <p>
          Book decorators who transform venues with floral, lighting and theme styling.
          Ideal for weddings, parties, and corporate events.
        </p>
        <div className="service-highlights">
          <div>
            <strong>Stylish themes</strong>
            <span>Beautiful décor concepts designed for your event style.</span>
          </div>
          <div>
            <strong>Customized designs</strong>
            <span>Flexible packages for stage, table, and venue decorations.</span>
          </div>
        </div>
      </div>

      <ServiceList
        title="Available Decorators"
        data={servicesData.decoration}
        serviceType="Decoration"
        about="Review decorator details and book the provider that fits your celebration."
      />
    </div>
  );
}

