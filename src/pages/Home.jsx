import RegisterLoginNudge from "../auth/RegisterLoginNudge";
import ServicePostsTable from "../service-posts/ServicePostsTable";
import ServicePostSearch from "../service-posts/ServicePostsSearch";

export default function Home() {
  return (
    <>
      <ServicePostSearch></ServicePostSearch>
      <ServicePostsTable></ServicePostsTable>
      <RegisterLoginNudge></RegisterLoginNudge>
    </>
  );
}
