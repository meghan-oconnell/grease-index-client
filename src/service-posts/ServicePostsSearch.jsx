import "./service-posts.css";

export default function ServicePostSearch() {
  return (
    <form action="" className="service-search-form">
      <h3>Find a price...</h3>
      <label htmlFor="service">
        Service:
        <select name="service">
          <option value="">Choose a service...</option>
          <option value="ex1-tire-rotation">Tire rotation</option>
          <option value="ex2-coolant-flush">Coolant flush</option>
          <option value="ex3-battery-replacement">Battery replacement</option>
        </select>
      </label>
      <div className="location-inputs">
        <label>
          State:
          <select name="state">
            <option value="">Choose a State...</option>
            <option value="CA">California</option>
            <option value="OR">Oregon</option>
            <option value="WI">Wisconsin</option>
          </select>
        </label>
        <label>
          Zip:
          <input name="zip" />
        </label>
      </div>

      <button className="btn-search-prices">Search prices</button>
    </form>
  );
}
