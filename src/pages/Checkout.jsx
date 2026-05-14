import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { sendOrderEmail } from "../utils/sendEmail";

function Checkout() {
  const { cart, total, clearCart } = useContext(CartContext);

  const [payment, setPayment] = useState("");
  const [delivery, setDelivery] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false); // Nouvel état pour le succès

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    email: ""
  });

  // 💾 CHARGER FORM AU REFRESH
  useEffect(() => {
    const savedForm = localStorage.getItem("checkout-form");
    if (savedForm) {
      setForm(JSON.parse(savedForm));
    }
  }, []);

  // 💾 SAUVEGARDE AUTO FORM
  useEffect(() => {
    localStorage.setItem("checkout-form", JSON.stringify(form));
  }, [form]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🚀 ENVOI COMMANDE
  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.email) {
      alert("Remplis nom, téléphone et email");
      return;
    }

    if (!payment || !delivery) {
      alert("Choisis paiement et livraison");
      return;
    }

    if (cart.length === 0) {
      alert("Panier vide");
      return;
    }

    setLoading(true);

    try {
      await sendOrderEmail({
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        payment,
        delivery,
        order: cart.map((i) => `${i.name} x${i.qty}`).join(", "),
        total
      });

      // ✅ Commande réussie - on affiche le succès
      setSuccess(true);
      setLoading(false);

      // ⏱️ Attendre 3 secondes pour que le client voie "Commande envoyée ✓"
      setTimeout(() => {
        // 🧹 RESET PROPRE APRÈS COMMANDE
        clearCart();
        localStorage.removeItem("cart");
        localStorage.removeItem("checkout-form");

        setForm({
          name: "",
          phone: "",
          address: "",
          email: ""
        });

        setPayment("");
        setDelivery("");
        setSuccess(false);
      }, 3000);

    } catch (error) {
      console.log(error);
      alert("Erreur commande ❌");
      setLoading(false);
      setSuccess(false);
    }
  };

  // ❌ ANNULER COMMANDE
  const handleCancel = () => {
    clearCart();
    localStorage.removeItem("cart");
    alert("Commande annulée ❌");
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundPattern}></div>
      
      <div style={styles.checkoutCard}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerIcon}>💳</div>
          <h1 style={styles.title}>Finaliser ma commande</h1>
          <p style={styles.subtitle}>Vérifiez vos informations avant validation</p>
        </div>

        {/* Résumé de la commande */}
        <div style={styles.orderSummary}>
          <div style={styles.summaryHeader}>
            <span style={styles.summaryIcon}>🛒</span>
            <h3 style={styles.summaryTitle}>Récapitulatif</h3>
          </div>
          
          <div style={styles.itemsList}>
            {cart.map((item) => (
              <div key={item.id} style={styles.orderItem}>
                <span style={styles.itemName}>🍔 {item.name}</span>
                <div style={styles.itemDetails}>
                  <span style={styles.itemQty}>x{item.qty}</span>
                  <span style={styles.itemPrice}>{(item.price * item.qty).toLocaleString()} FCFA</span>
                </div>
              </div>
            ))}
          </div>
          
          <div style={styles.totalSection}>
            <span style={styles.totalLabel}>Total</span>
            <span style={styles.totalAmount}>{total.toLocaleString()} FCFA</span>
          </div>
        </div>

        {/* Formulaire */}
        <div style={styles.formSection}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionIcon}>📝</span>
            <h3 style={styles.sectionTitle}>Informations personnelles</h3>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Nom complet *</label>
            <input
              name="name"
              placeholder="Jean Dupont"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.formRow}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Téléphone *</label>
              <input
                name="phone"
                placeholder="+225 07 00 00 00"
                value={form.phone}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email *</label>
              <input
                name="email"
                placeholder="jean@email.com"
                value={form.email}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Adresse de livraison</label>
            <input
              name="address"
              placeholder="Votre adresse complète"
              value={form.address}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
        </div>

        {/* Options de paiement et livraison */}
        <div style={styles.optionsSection}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionIcon}>💵</span>
            <h3 style={styles.sectionTitle}>Mode de paiement</h3>
          </div>
          
          <select
            onChange={(e) => setPayment(e.target.value)}
            value={payment}
            style={styles.select}
          >
            <option value="">Choisissez votre moyen de paiement</option>
            <option value="Airtel Money">📱 Airtel Money</option>
            <option value="Moov Money">📱 Moov Money</option>
            <option value="Carte Bancaire">💳 Carte Bancaire</option>
          </select>

          <div style={styles.sectionHeader}>
            <span style={styles.sectionIcon}>🚚</span>
            <h3 style={styles.sectionTitle}>Mode de livraison</h3>
          </div>
          
          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="delivery"
                value="livraison"
                checked={delivery === "livraison"}
                onChange={(e) => setDelivery(e.target.value)}
                style={styles.radioInput}
              />
              <span style={styles.radioCustom}></span>
              <span style={styles.radioText}>
                <strong>Livraison 🚚</strong>
                <small>À domicile (frais selon distance)</small>
              </span>
            </label>

            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="delivery"
                value="sur_place"
                checked={delivery === "sur_place"}
                onChange={(e) => setDelivery(e.target.value)}
                style={styles.radioInput}
              />
              <span style={styles.radioCustom}></span>
              <span style={styles.radioText}>
                <strong>Sur place 🪑</strong>
                <small>À emporter ou sur place</small>
              </span>
            </label>
          </div>
        </div>

        {/* Boutons d'action */}
        <div style={styles.actionsSection}>
          <button
            onClick={handleSubmit}
            disabled={loading || success}
            style={
              success 
                ? {...styles.button, ...styles.buttonSuccess}
                : (loading ? {...styles.button, ...styles.buttonLoading} : styles.button)
            }
          >
            {success ? (
              <>
                <span>✓</span>
                Commande envoyée !
              </>
            ) : loading ? (
              <>
                <span style={styles.loader}></span>
                Envoi en cours...
              </>
            ) : (
              <>
                <span>✅</span>
                Valider la commande
              </>
            )}
          </button>

          <button
            onClick={handleCancel}
            disabled={loading || success}
            style={loading || success ? {...styles.cancelButton, ...styles.cancelButtonDisabled} : styles.cancelButton}
          >
            <span>❌</span>
            Annuler la commande
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
    fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif",
    padding: "40px 20px",
    position: "relative",
    overflowX: "hidden"
  },

  backgroundPattern: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `radial-gradient(circle at 20% 50%, rgba(211, 47, 47, 0.05) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(211, 47, 47, 0.05) 0%, transparent 50%)`,
    pointerEvents: "none",
    zIndex: 0
  },

  checkoutCard: {
    maxWidth: "800px",
    margin: "0 auto",
    background: "rgba(30, 30, 30, 0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: "30px",
    overflow: "hidden",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    position: "relative",
    zIndex: 1,
    animation: "slideUp 0.6s ease"
  },

  header: {
    background: "linear-gradient(135deg, #d32f2f, #8b0000)",
    padding: "40px 30px",
    textAlign: "center",
    position: "relative"
  },

  headerIcon: {
    fontSize: "3rem",
    marginBottom: "10px",
    animation: "bounce 1s infinite"
  },

  title: {
    color: "#fff",
    fontSize: "2rem",
    fontWeight: "bold",
    margin: "10px 0",
    textShadow: "2px 2px 4px rgba(0,0,0,0.2)"
  },

  subtitle: {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: "0.9rem",
    margin: 0
  },

  orderSummary: {
    margin: "30px",
    padding: "25px",
    background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "20px",
    border: "1px solid rgba(255, 255, 255, 0.1)"
  },

  summaryHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
    paddingBottom: "15px",
    borderBottom: "2px solid rgba(211, 47, 47, 0.3)"
  },

  summaryIcon: {
    fontSize: "1.5rem"
  },

  summaryTitle: {
    color: "#fff",
    fontSize: "1.3rem",
    margin: 0
  },

  itemsList: {
    maxHeight: "300px",
    overflowY: "auto",
    marginBottom: "20px"
  },

  orderItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
  },

  itemName: {
    color: "#fff",
    fontSize: "0.95rem"
  },

  itemDetails: {
    display: "flex",
    gap: "15px",
    alignItems: "center"
  },

  itemQty: {
    color: "#ff6b6b",
    fontWeight: "bold",
    fontSize: "0.9rem"
  },

  itemPrice: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: "0.95rem"
  },

  totalSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "20px",
    marginTop: "10px",
    borderTop: "2px solid rgba(211, 47, 47, 0.3)"
  },

  totalLabel: {
    color: "#fff",
    fontSize: "1.2rem",
    fontWeight: "bold"
  },

  totalAmount: {
    color: "#ff6b6b",
    fontSize: "1.5rem",
    fontWeight: "bold"
  },

  formSection: {
    margin: "30px",
    marginTop: 0
  },

  optionsSection: {
    margin: "30px",
    marginTop: 0
  },

  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px"
  },

  sectionIcon: {
    fontSize: "1.3rem"
  },

  sectionTitle: {
    color: "#fff",
    fontSize: "1.1rem",
    margin: 0,
    fontWeight: "600"
  },

  formGroup: {
    marginBottom: "20px",
    flex: 1
  },

  formRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "0"
  },

  label: {
    display: "block",
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: "0.85rem",
    marginBottom: "8px",
    fontWeight: "500"
  },

  input: {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "0.95rem",
    transition: "all 0.3s ease",
    outline: "none",
    boxSizing: "border-box",
    ":focus": {
      borderColor: "#d32f2f",
      background: "rgba(255, 255, 255, 0.08)",
      boxShadow: "0 0 0 3px rgba(211, 47, 47, 0.1)"
    }
  },

  select: {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "0.95rem",
    transition: "all 0.3s ease",
    outline: "none",
    cursor: "pointer",
    marginBottom: "30px"
  },

  radioGroup: {
    display: "flex",
    gap: "20px",
    flexDirection: "column"
  },

  radioLabel: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "15px",
    background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    position: "relative",
    ":hover": {
      background: "rgba(255, 255, 255, 0.08)"
    }
  },

  radioInput: {
    position: "absolute",
    opacity: 0,
    cursor: "pointer"
  },

  radioCustom: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    position: "relative",
    transition: "all 0.3s ease"
  },

  radioText: {
    display: "flex",
    flexDirection: "column",
    color: "#fff",
    gap: "4px"
  },

  actionsSection: {
    margin: "30px",
    marginTop: "20px",
    marginBottom: "40px",
    display: "flex",
    gap: "15px",
    flexDirection: "column"
  },

  button: {
    padding: "16px",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "14px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    position: "relative",
    overflow: "hidden",
    ":hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 10px 20px rgba(211, 47, 47, 0.3)"
    },
    ":active": {
      transform: "translateY(0)"
    }
  },

  buttonLoading: {
    opacity: 0.8,
    cursor: "wait",
    ":hover": {
      transform: "none"
    }
  },

  buttonSuccess: {
    background: "linear-gradient(135deg, #2e7d32, #1b5e20)",
    cursor: "default",
    animation: "pulse 0.5s ease",
    ":hover": {
      transform: "none",
      boxShadow: "none"
    }
  },

  cancelButton: {
    padding: "16px",
    background: "rgba(255, 255, 255, 0.05)",
    color: "#fff",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "14px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    ":hover": {
      background: "rgba(255, 255, 255, 0.1)",
      borderColor: "rgba(211, 47, 47, 0.5)",
      transform: "translateY(-2px)"
    }
  },

  cancelButtonDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
    ":hover": {
      transform: "none"
    }
  },

  loader: {
    width: "18px",
    height: "18px",
    border: "2px solid #fff",
    borderTop: "2px solid transparent",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    display: "inline-block"
  }
};

// Ajout des animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes bounce {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.02);
    }
    100% {
      transform: scale(1);
    }
  }

  /* Styles pour les radios personnalisés */
  input[type="radio"]:checked + span {
    border-color: #d32f2f;
    background: #d32f2f;
    box-shadow: inset 0 0 0 4px rgba(30, 30, 30, 1);
  }

  /* Scrollbar personnalisée */
  .itemsList::-webkit-scrollbar {
    width: 6px;
  }

  .itemsList::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 10px;
  }

  .itemsList::-webkit-scrollbar-thumb {
    background: #d32f2f;
    border-radius: 10px;
  }

  /* Effet de focus sur les inputs */
  input:focus, select:focus {
    outline: none;
  }
`;
document.head.appendChild(styleSheet);

export default Checkout;