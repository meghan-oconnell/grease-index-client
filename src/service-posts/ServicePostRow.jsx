export default function ServicePostRow({ service_post }) {
  const date = new Date(service_post.date_serviced);
  const year = date.getFullYear();
  const monthAbrv = date.toLocaleString("default", { month: "short" });

  const service_name = service_post.service_name;

  return (
    <>
      <td className="first-column-value">{service_name}</td>
      <td>
        {service_post.state} - {service_post.zip_code}
      </td>
      <td>
        {service_post.car_make} {service_post.car_model} -
        {" " + service_post.car_year}
      </td>
      <td>
        {monthAbrv} {year}
      </td>
      <td>${service_post.cost}</td>
    </>
  );
}
