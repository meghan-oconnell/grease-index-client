import ServicePostRow from "./ServicePostRow";

export default function ServicePostsTable() {
  return (
    <table className="service-posts-table">
      <thead className="service-posts-table-head">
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
      </tbody>
    </table>
  );
}
