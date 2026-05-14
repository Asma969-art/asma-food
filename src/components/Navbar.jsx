import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { count } = useContext(CartContext);

  return (
    <nav style={styles.nav}>
      <h2>Asma's Food 🍽️</h2>

      <div style={styles.links}>
        <Link to="/">Accueil</Link>

        <Link to="/orders" style={styles.cartLink}>
          Commandes
          {count > 0 && (
            <span style={styles.badge}>{count}</span>
          )}
        </Link>

        <Link to="/contact">Contacts</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#111",
    color: "white"
  },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },
  cartLink: {
    position: "relative",
    color: "white"
  },
  badge: {
    marginLeft: "5px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px"
  }
};

export default Navbar;