export default function ServicePostSearch() {
  return (
    <section>
      <h2>How much is everyone else paying?</h2>
      <form action="">
        <label>
          Service:
          <input name="service" />
        </label>
        <label>
          State:
          <input name="state" />
        </label>
        <label>
          Zip:
          <input name="zip" />
        </label>
        <button>Search</button>
      </form>
    </section>
  );
}
