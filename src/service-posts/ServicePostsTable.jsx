import { useState, useEffect } from "react";

import ServicePostRow from "./ServicePostRow";
import { getServicePosts } from "../api/service_posts.js";

export default function ServicePostsTable({
  filters = {},
  refreshPosts,
  onCountLoaded,
}) {
  const [servicePosts, setSetServicePosts] = useState([]);

  const { user_id, service_id, state, zip_code } = filters;

  useEffect(() => {
    const fetchServicePosts = async () => {
      const service_posts_data = await getServicePosts({
        user_id,
        service_id,
        state,
        zip_code,
      });
      setSetServicePosts(service_posts_data);
      onCountLoaded?.(service_posts_data.length);
    };

    fetchServicePosts();
  }, [user_id, service_id, state, zip_code, refreshPosts]);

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
          {servicePosts.length > 0 ? (
            servicePosts.map((service_post) => {
              return (
                <tr key={service_post.id}>
                  <ServicePostRow service_post={service_post}></ServicePostRow>
                </tr>
              );
            })
          ) : (
            <tr>
              <td className="no-posts">No posts yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
