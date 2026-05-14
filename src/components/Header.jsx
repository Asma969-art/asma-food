import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Header() {
  const { count } = useContext(CartContext);

  return (
    <header style={styles.header}>
      <h2 style={styles.logo}>🍔 Asma's Food</h2>

      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>
          Accueil
        </Link>

        <Link to="/orders" style={styles.link}>
          Commandes
        </Link>

        <Link to="/contact" style={styles.link}>
          Contact
        </Link>

        <Link to="/reservation" style={styles.link}>
          Réservation
        </Link>
      </nav>

      <div style={styles.cart}>
        🧺

        {count > 0 && (
          <span style={styles.badge}>
            {count}
          </span>
        )}
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    background: "#111",
    color: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },

  logo: {
    margin: 0
  },

  nav: {
    display: "flex",
    gap: "15px"
  },

  link: {
    color: "#fff",
    textDecoration: "none"
  },

  cart: {
    position: "relative",
    fontSize: "22px",
    cursor: "pointer"
  },

  badge: {
    position: "absolute",
    top: "-8px",
    right: "-10px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    fontSize: "12px",
    width: "18px",
    height: "18px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }
};

export default Header;