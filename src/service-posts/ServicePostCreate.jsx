import { useState, useEffect } from "react";
import { getServices } from "../api/services.js";
import { states } from "../data/states.js";

export default function ServicePostCreate() {
  const [services, setServices] = useState([]);
  useEffect(() => {
    const fetchServices = async () => {
      const services_data = await getServices();
      setServices(services_data);
    };
    fetchServices();
  }, []);

  return (
    <form action="" className="service-post-create-form">
      <h3>Share new price</h3>
      <div>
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
            </select>
          </label>
        </div>
        <label htmlFor="date">
          Date:
          <input id="date" name="date"></input>
        </label>
        <label htmlFor="cost">
          Cost:
          <input id="cost" name="cost"></input>
        </label>
      </div>

      <h4>Location</h4>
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
        <button className="btn-create-service-post">Create posting</button>
      </div>
    </form>
  );
}
