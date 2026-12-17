import { useState, useEffect } from "react";
import { getServices } from "../api/services.js";
import { createServicePost } from "../api/service_posts.js";
import { states } from "../data/states.js";

export default function ServicePostCreate({ onCreate }) {
  const [services, setServices] = useState([]);
  const [error, setError] = useState(null);

  const tryCreate = async (formData) => {
    const service_id = formData.get("service");
    const state = formData.get("state");
    const zip_code = formData.get("zip");
    const car_make = formData.get("car-make");
    const car_model = formData.get("car-model");
    const car_year = formData.get("car-year");
    const cost = formData.get("cost");
    const date_serviced = formData.get("date");

    try {
      await createServicePost({
        service_id,
        state,
        zip_code,
        car_make,
        car_model,
        car_year,
        cost,
        date_serviced,
      });
      onCreate();
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    const fetchServices = async () => {
      const services_data = await getServices();
      setServices(services_data);
    };
    fetchServices();
  }, []);

  return (
    <form action={tryCreate} className="service-post-create-form">
      <h2>Share a new price</h2>
      {error && (
        <div role="alert" className="error-alert">
          {error}
        </div>
      )}
      <div className="service-inputs">
        <h3>Service</h3>
        <div>
          <label htmlFor="service">
            Service:
            <select name="service" required>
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
          <input id="date" name="date" type="date" required></input>
        </label>
        <label htmlFor="cost">
          Cost:
          <input
            id="cost"
            name="cost"
            type="text"
            inputMode="decimal"
            required
          ></input>
        </label>
      </div>
      <div className="car-inputs">
        <h3>Car</h3>
        <label htmlFor="car-make">
          Car make:
          <input id="car-make" name="car-make" required></input>
        </label>
        <label htmlFor="car-model">
          Car model:
          <input id="car-model" name="car-model" required />
        </label>
        <label htmlFor="car-year">
          Car year:
          <input id="car-year" name="car-year" required />
        </label>
      </div>

      <div className="location-inputs">
        <h3>Location</h3>
        <label htmlFor="state">
          State:
          <select name="state" required>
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
          <input name="zip" required />
        </label>
      </div>
      <button className="btn-create-service-post">Create posting</button>
    </form>
  );
}
