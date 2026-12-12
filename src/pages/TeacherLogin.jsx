
import { Link } from "react-router-dom";

const TeacherLogin = () => {
  return (
    <div className="container py-5 text-center">
      <h2>Teacher Login</h2>
      <p>Lavanya's teacher dashboard will be developed here.</p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
};

export default TeacherLogin;
