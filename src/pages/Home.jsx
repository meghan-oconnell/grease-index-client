import RegisterLoginNudge from "../auth/RegisterLoginNudge";
import ServicePostsTable from "../service-posts/ServicePostsTable";
import ServicePostSearch from "../service-posts/ServicePostsSearch";
import LandingBlurb from "../layout/LandingBlurb";
import { CheckEngineIcon } from "../icons/Icons";

export default function Home() {
  return (
    <section className="home-pg">
      <h1 className="top-question">What are people paying for car repairs?</h1>
      <div className="hero">
        <ServicePostSearch></ServicePostSearch>
        <LandingBlurb></LandingBlurb>
      </div>
      <RegisterLoginNudge></RegisterLoginNudge>
      <span className="icon-header2">
        <CheckEngineIcon></CheckEngineIcon>
        <h2>Recent reports</h2>
      </span>
      <ServicePostsTable></ServicePostsTable>
    </section>
  );
}
