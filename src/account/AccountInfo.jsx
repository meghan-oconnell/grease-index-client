import { useAuth } from "../auth/AuthContext.jsx";

export default function AccountInfo() {
  const { user } = useAuth();

  const userCreatedAt = new Date(user?.created_at);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const creationMonth = monthNames[userCreatedAt.getMonth()];
  const creationDate = userCreatedAt.getDate();
  const creationYear = userCreatedAt.getFullYear();

  return (
    <div className="account-info-container">
      <h3>Username: {user?.username}</h3>
      {userCreatedAt ? (
        <p>
          User since: {creationMonth} {creationDate}, {creationYear}
        </p>
      ) : (
        <p>No account creation history.</p>
      )}
    </div>
  );
}
