import "./Profile.css";

function Profile() {
  const first = localStorage.getItem("first_name") || "";
  const last = localStorage.getItem("last_name") || "";
  const mobile = localStorage.getItem("mobile") || "";
  const email = localStorage.getItem("email") || "";
  const score = localStorage.getItem("score") || "Not Attempted";
  const tech = localStorage.getItem("technology") || "Not Selected";

  return (
    <div className="profile">
      <h2>My Profile</h2>

      <div className="profile-card">

        <p><b>Name :</b> {first} {last}</p>

        <p><b>Email :</b> {email}</p>

        <p><b>Mobile :</b> {mobile}</p>

        <p><b>Technology :</b> {tech}</p>

        <p><b>Score :</b> {score}</p>

      </div>
    </div>
  );
}

export default Profile;