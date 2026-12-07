import ServiceList from "../components/ServiceList";
import servicesData from "../serviceData";
import "../styles/App.css";

export default function Beautician() {
  return (
    <div className="service-page">
      <div className="service-header service-header-beautician">
        <span className="service-label">Beautician</span>
        <h1>Beauty & Styling Experts</h1>
        <p>
          Book experienced beauticians for makeup, hair, skincare, and bridal styling.
          Great availability and personalised event-ready looks.
        </p>
        <div className="service-highlights">
          <div>
            <strong>Trusted professionals</strong>
            <span>Certified stylists for weddings, parties and photoshoots.</span>
          </div>
          <div>
            <strong>Flexible booking</strong>
            <span>Choose a provider, fill your details, and confirm instantly.</span>
          </div>
        </div>
      </div>

      <ServiceList
        title="Available Beauticians"
        data={servicesData.beautician}
        serviceType="Beautician"
        about="Select a beautician and continue to the booking confirmation page."
      />
    </div>
  );
}

 