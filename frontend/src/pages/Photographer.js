import ServiceList from "../components/ServiceList";
import servicesData from "../serviceData";
import "../styles/App.css";

export default function Photographer() {
  return (
    <div className="service-page">
      <div className="service-header service-header-photographer">
        <span className="service-label">Photographer</span>
        <h1>Capture Your Best Moments</h1>
        <p>
          Choose a skilled photographer for ceremonies, portraits, and event coverage.
          Professional albums, candid shots, and memorable storytelling.
        </p>
        <div className="service-highlights">
          <div>
            <strong>Creative portfolios</strong>
            <span>Experienced photographers for weddings, events and portraits.</span>
          </div>
          <div>
            <strong>Clear pricing</strong>
            <span>Compare packages and reserve the team that fits your budget.</span>
          </div>
        </div>
      </div>

      <ServiceList
        title="Available Photographers"
        data={servicesData.photographer}
        serviceType="Photographer"
        about="Pick a photographer to view provider details and book your session."
      />
    </div>
  );
}

