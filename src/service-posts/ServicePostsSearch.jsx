import { useState, useEffect } from "react";
import { getServices } from "../api/services.js";
import { states } from "../data/states.js";

export default function ServicePostSearch({ onSearch }) {
  const [services, setServices] = useState([]);

  const trySearch = async (formData) => {
    const service_id = formData.get("service");
    const state = formData.get("state");
    const zip_code = formData.get("zip");

    onSearch({ service_id, state, zip_code });
  };

  useEffect(() => {
    const fetchServices = async () => {
      const services_data = await getServices();
      setServices(services_data);
    };
    fetchServices();
  }, []);

  return (
    <form action={trySearch} className="service-search-form">
      <h2 className="search-service-prompt">Find a price...</h2>
      <div className="service-inputs">
        <label htmlFor="service">
          Service:
          <select name="service">
            <option value="">Choose a service...</option>
            {services.map((service) => {
              return (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              );
            })}
          </select>
        </label>
      </div>
      <div className="location-inputs">
        <label htmlFor="state">
          State:
          <select name="state">
            <option value="">Choose a State...</option>
            {states.map((state) => {
              return (
                <option key={state} value={state}>
                  {state}
                </option>
              );
            })}
          </select>
        </label>
        <label htmlFor="zip">
          Zip:
          <input name="zip" placeholder="Type zipcode..." />
        </label>
      </div>
      <button className="btn-search-prices">Search prices</button>
    </form>
  );
}
