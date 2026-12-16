import { useState, useEffect } from "react";

import { getServices } from "../api/services.js";
import { states } from "../data/states.js";

export default function ServicePostSearch() {
  const [services, setServices] = useState([]);
  useEffect(() => {
    const fetchServices = async () => {
      const services_data = await getServices();
      setServices(services_data);
    };
    fetchServices();
  }, []);

  return (
    <form action="" className="service-search-form">
      <h2 className="search-service-prompt">Find a price...</h2>
      <div className="service-input">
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

            <option value="ex1-tire-rotation">Tire rotation</option>
            <option value="ex2-coolant-flush">Coolant flush</option>
            <option value="ex3-battery-replacement">Battery replacement</option>
          </select>
        </label>
      </div>
      <div className="location-inputs">
        <label>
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
        <label>
          Zip:
          <input name="zip" placeholder="Type zipcode..." />
        </label>
      </div>

      <button className="btn-search-prices">Search prices</button>
    </form>
  );
}
