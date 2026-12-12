
import { Link } from "react-router-dom";

const StudentLogin = () => {
  return (
    <div className="container py-5 text-center">
      <h2>Student Portal</h2>
      <p>Student examination portal will be developed here.</p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
};

export default StudentLogin;
