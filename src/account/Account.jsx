import { useState } from "react";
import ServicePostsTable from "../service-posts/ServicePostsTable";
import AccountInfo from "./AccountInfo.jsx";
import ServicePostCreate from "../service-posts/ServicePostCreate.jsx";
import { SteeringWheelIcon } from "../icons/Icons.jsx";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Account() {
  const { user } = useAuth();
  const [numberOfPosts, setNumberOfPosts] = useState();
  const [refreshPosts, setRefreshPosts] = useState(false);
  const handlePostCreated = () => {
    setRefreshPosts(!refreshPosts);
  };

  return (
    <>
      {user ? (
        <>
          <span className="icon-header">
            <SteeringWheelIcon></SteeringWheelIcon>
            <h1>Your {user?.role} account</h1>
          </span>
          <section className="account-container">
            <ServicePostCreate onCreate={handlePostCreated}></ServicePostCreate>
            <div className="user-container">
              <h2>What you've reported</h2>
              <ServicePostsTable
                filters={{ user_id: user.id }}
                refreshPosts={refreshPosts}
                onCountLoaded={setNumberOfPosts}
              ></ServicePostsTable>
              <div className="user-sub-container">
                <AccountInfo></AccountInfo>
                <div className="posts-info-container">
                  <div className="post-description">
                    <div className="account-post-number">
                      {numberOfPosts ?? "..."}
                    </div>
                    <p>reports shared</p>
                  </div>
                  <div className="post-description">
                    <div className="account-post-number">0</div>
                    <p>flagged for review</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <h2>Log in to see account details.</h2>
        </>
      )}
    </>
  );
}
