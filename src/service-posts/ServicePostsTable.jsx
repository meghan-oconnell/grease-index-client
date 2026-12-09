import ServicePostRow from "./ServicePostRow";

export default function ServicePostsTable() {
  return (
    <div className="table-container">
      <table className="service-posts-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Location</th>
            <th>Car</th>
            <th>Date</th>
            <th>Paid</th>
          </tr>
        </thead>
        <tbody>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
          <ServicePostRow></ServicePostRow>
        </tbody>
      </table>
    </div>
  );
}
