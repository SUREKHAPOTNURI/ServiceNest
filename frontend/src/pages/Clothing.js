import ServiceList from "../components/ServiceList";
import servicesData from "../serviceData";
import "../styles/App.css";

export default function Clothing() {
  return (
    <div className="service-page">
      <div className="service-header service-header-clothing">
        <span className="service-label">Clothing</span>
        <h1>Custom Fashion & Tailoring</h1>
        <p>
          Browse clothing providers for customized outfits, bridal wear, and event styling.
          Look your best with expert stitching and fashion guidance.
        </p>
        <div className="service-highlights">
          <div>
            <strong>Custom tailoring</strong>
            <span>Personalized suits, dresses and traditional outfits.</span>
          </div>
          <div>
            <strong>Quality service</strong>
            <span>Trusted tailors and style consultants for every occasion.</span>
          </div>
        </div>
      </div>

      <ServiceList
        title="Available Clothing Providers"
        data={servicesData.clothing}
        serviceType="Clothing"
        about="Select a clothing expert and move to booking confirmation."
      />
    </div>
  );
}

