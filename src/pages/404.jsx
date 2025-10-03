import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="container" style={styles.container}>
      <h1 style={styles.title}>404 - Page Not Found!</h1>
      <p style={styles.message}>
        Ooops! The page you're looking for does not exist
      </p>
      <Link to="/" style={styles.link}>
        ⬅️ Go Back Home
      </Link>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "80px 20px",
    color: "#fff",
  },

  title: {
    fontSize: "50px",
    marginBottom: "20px",
  },

  message: {
    fontSize: "12px",
    marginBottom: "30px",
  },

  link: {
    textDecoration: "none",
    color: "#007bff",
    fontWeight: "bold",
  },
};

export default NotFoundPage;
