import ServicePostRow from "./ServicePostRow";

export default function ServicePostsTable() {
  return (
    <table>
      <tr>
        <th>Service</th>
        <th>Location</th>
        <th>Car</th>
        <th>Date</th>
        <th>Paid</th>
      </tr>
      <ServicePostRow></ServicePostRow>
      <ServicePostRow></ServicePostRow>
      <ServicePostRow></ServicePostRow>
    </table>
  );
}
