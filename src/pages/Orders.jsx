import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Orders() {
  const {
    cart,
    total,
    addToCart,
    decreaseQty,
    removeFromCart,
    clearCart
  } = useContext(CartContext);

  // 🔍 TEST
  console.log(cart);

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <div style={styles.logoWrapper}>
          <span style={styles.logoIcon}>🧺</span>
          <h1 style={styles.title}>Mes commandes</h1>
        </div>
        <p style={styles.subtitle}>Vérifiez et gérez vos plats</p>
      </div>

      <div style={styles.content}>
        {/* 🧪 DEBUG */}
        <div style={styles.debugBadge}>
          📦 {cart.length} article{cart.length > 1 ? 's' : ''} dans votre panier
        </div>

        {cart.length === 0 ? (
          <div style={styles.empty}>
            <span style={styles.emptyEmoji}>🍽️</span>
            <p style={styles.emptyText}>Aucune commande pour le moment</p>
            <Link to="/">
              <button style={styles.emptyBtn}>Découvrir le menu 🍔</button>
            </Link>
          </div>
        ) : (
          <>
            <div style={styles.list}>
              {cart.map((item) => (
                <div key={item.id} style={styles.card}>
                  <div style={styles.cardLeft}>
                    <h3 style={styles.itemName}>{item.name}</h3>
                    <p style={styles.itemPrice}>{item.price.toLocaleString()} FCFA</p>
                  </div>

                  <div style={styles.cardRight}>
                    <div style={styles.actions}>
                      <button
                        style={styles.qtyBtn}
                        onClick={() => decreaseQty(item.id)}
                      >
                        -
                      </button>
                      <span style={styles.qty}>{item.qty}</span>
                      <button
                        style={styles.qtyBtn}
                        onClick={() => addToCart(item)}
                      >
                        +
                      </button>
                      <button
                        style={styles.removeBtn}
                        onClick={() => removeFromCart(item.id)}
                        title="Retirer du panier"
                      >
                        🗑️
                      </button>
                    </div>
                    <div style={styles.totalItem}>
                      <span style={styles.totalLabel}>Total</span>
                      <span style={styles.totalAmount}>{(item.price * item.qty).toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.summaryCard}>
              <div style={styles.summaryLeft}>
                <h2 style={styles.summaryTitle}>Récapitulatif</h2>
                <div style={styles.totalRow}>
                  <span>Total à payer :</span>
                  <strong style={styles.totalAmountLarge}>{total.toLocaleString()} FCFA</strong>
                </div>
                <button
                  onClick={clearCart}
                  style={styles.clearBtn}
                >
                  🧹 Vider le panier
                </button>
              </div>

              <Link to="/checkout" style={styles.link}>
                <button style={styles.paymentBtn}>
                  💳 Paiement
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
    fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif"
  },
  hero: {
    background: "linear-gradient(120deg, #d32f2f 0%, #b71c1c 100%)",
    padding: "clamp(30px, 8vw, 40px) 16px clamp(40px, 10vw, 50px)",
    textAlign: "center",
    borderRadius: "0 0 30px 30px",
    marginBottom: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  },
  logoWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    marginBottom: "8px",
    animation: "fadeInDown 0.8s ease"
  },
  logoIcon: {
    fontSize: "clamp(2rem, 8vw, 2.5rem)",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "50%",
    padding: "10px",
    backdropFilter: "blur(10px)"
  },
  title: {
    fontSize: "clamp(1.4rem, 6vw, 2rem)",
    fontWeight: "bold",
    color: "#fff",
    textShadow: "2px 2px 10px rgba(0,0,0,0.3)",
    margin: 0
  },
  subtitle: {
    fontSize: "clamp(0.8rem, 4vw, 0.95rem)",
    color: "#fff",
    opacity: 0.95,
    marginTop: "6px"
  },
  content: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "0 16px 50px"
  },
  debugBadge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    padding: "6px 16px",
    borderRadius: "30px",
    fontSize: "clamp(0.75rem, 3.5vw, 0.85rem)",
    color: "#ff6b6b",
    fontWeight: "bold",
    marginBottom: "20px",
    border: "1px solid rgba(255,255,255,0.2)"
  },
  empty: {
    textAlign: "center",
    padding: "clamp(50px, 15vw, 80px) 16px",
    background: "rgba(30,30,30,0.6)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.1)"
  },
  emptyEmoji: {
    fontSize: "clamp(3.5rem, 12vw, 5rem)",
    display: "block",
    marginBottom: "15px",
    animation: "pulse 2s infinite"
  },
  emptyText: {
    fontSize: "clamp(1rem, 4.5vw, 1.2rem)",
    color: "#ccc",
    marginBottom: "25px"
  },
  emptyBtn: {
    padding: "12px 24px",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "50px",
    fontSize: "clamp(0.85rem, 4vw, 1rem)",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    width: "100%",
    maxWidth: "280px",
    margin: "0 auto",
    display: "block",
    touchAction: "manipulation"
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "25px"
  },
  card: {
    background: "rgba(30,30,30,0.8)",
    backdropFilter: "blur(10px)",
    borderRadius: "16px",
    padding: "14px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
    transition: "all 0.3s ease"
  },
  cardLeft: {
    flex: 1,
    minWidth: "120px"
  },
  itemName: {
    fontSize: "clamp(0.95rem, 4.5vw, 1.1rem)",
    fontWeight: "bold",
    color: "#fff",
    margin: "0 0 4px 0"
  },
  itemPrice: {
    fontSize: "clamp(0.8rem, 3.5vw, 0.85rem)",
    color: "#ff6b6b",
    margin: 0,
    fontWeight: "500"
  },
  cardRight: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    justifyContent: "flex-end"
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  qtyBtn: {
    width: "clamp(32px, 8vw, 36px)",
    height: "clamp(32px, 8vw, 36px)",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#d32f2f",
    color: "#fff",
    fontSize: "clamp(1rem, 4vw, 1.2rem)",
    fontWeight: "bold",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    touchAction: "manipulation"
  },
  qty: {
    minWidth: "28px",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: "clamp(1rem, 4vw, 1.1rem)",
    color: "#fff"
  },
  removeBtn: {
    background: "rgba(255,100,100,0.2)",
    color: "#ff6b6b",
    border: "1px solid rgba(255,100,100,0.3)",
    borderRadius: "10px",
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: "clamp(0.85rem, 4vw, 1rem)",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    touchAction: "manipulation"
  },
  totalItem: {
    textAlign: "right",
    minWidth: "100px"
  },
  totalLabel: {
    fontSize: "clamp(0.65rem, 3vw, 0.7rem)",
    color: "#999",
    display: "block"
  },
  totalAmount: {
    fontSize: "clamp(0.85rem, 4vw, 0.95rem)",
    fontWeight: "bold",
    color: "#ff6b6b"
  },
  summaryCard: {
    background: "rgba(30,30,30,0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "20px",
    marginTop: "15px",
    border: "1px solid rgba(255,255,255,0.15)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px"
  },
  summaryLeft: {
    flex: 1,
    minWidth: "200px"
  },
  summaryTitle: {
    fontSize: "clamp(1.2rem, 5vw, 1.4rem)",
    color: "#fff",
    margin: "0 0 12px 0"
  },
  totalRow: {
    fontSize: "clamp(0.9rem, 4vw, 1rem)",
    color: "#ccc",
    marginBottom: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px"
  },
  totalAmountLarge: {
    fontSize: "clamp(1.2rem, 5vw, 1.4rem)",
    color: "#ff6b6b",
    fontWeight: "bold"
  },
  clearBtn: {
    padding: "10px 18px",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "clamp(0.8rem, 3.5vw, 0.85rem)",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    width: "100%",
    touchAction: "manipulation"
  },
  link: {
    textDecoration: "none",
    width: "100%",
    flex: 1
  },
  paymentBtn: {
    padding: "14px 20px",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "14px",
    fontSize: "clamp(0.95rem, 4.5vw, 1.05rem)",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    boxShadow: "0 4px 15px rgba(211,47,47,0.3)",
    width: "100%",
    touchAction: "manipulation"
  }
};

// Inject animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  
  .qtyBtn:active {
    transform: scale(0.95);
    background: #b71c1c;
  }
  
  .removeBtn:active {
    background: rgba(255,80,80,0.3);
    transform: scale(0.98);
  }
  
  .clearBtn:active {
    background: rgba(255,255,255,0.2);
    transform: translateY(-1px);
  }
  
  .paymentBtn:active {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(211,47,47,0.5);
  }
  
  .emptyBtn:active {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(211,47,47,0.4);
  }
  
  .card:active {
    transform: translateX(3px);
  }
  
  /* Mobile optimizations */
  @media (max-width: 480px) {
    .card {
      flex-direction: column;
      align-items: stretch;
    }
    
    .cardRight {
      justify-content: space-between;
    }
    
    .totalItem {
      text-align: left;
    }
    
    .summaryCard {
      flex-direction: column;
    }
    
    .totalRow {
      justify-content: space-between;
      flex-direction: row;
    }
    
    .summaryLeft {
      width: 100%;
    }
    
    .clearBtn {
      width: 100%;
    }
  }
  
  @media (max-width: 380px) {
    .cardRight {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }
    
    .actions {
      justify-content: center;
    }
    
    .totalItem {
      text-align: center;
    }
  }
  
  /* Better touch targets for mobile */
  button {
    min-height: 40px;
  }
  
  /* Smooth transitions */
  * {
    -webkit-tap-highlight-color: transparent;
  }
`;
document.head.appendChild(styleSheet);

export default Orders;