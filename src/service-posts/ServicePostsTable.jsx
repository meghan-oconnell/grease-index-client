import { useState, useEffect } from "react";

import ServicePostRow from "./ServicePostRow";
import { getServicePosts } from "../api/service_posts.js";

export default function ServicePostsTable() {
  const [servicePosts, setSetPosts] = useState([]);

  useEffect(() => {
    const fetchServicePosts = async () => {
      const service_posts_data = await getServicePosts();
      setSetPosts(service_posts_data);
    };

    fetchServicePosts();
  }, []);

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
          {servicePosts.map((service_post) => {
            return (
              <tr key={service_post.id}>
                <ServicePostRow service_post={service_post}></ServicePostRow>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
