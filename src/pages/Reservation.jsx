import { useState } from "react";

const initialTables = [
  {
    id: 1,
    name: "Table Romantique",
    location: "Salle principale",
    image: "/table 4.jpg",
    available: true,
    capacity: "2 personnes",
    description: "Parfaite pour un dîner en amoureux"
  },
  {
    id: 2,
    name: "Table Terrasse",
    location: "Terrasse",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500&h=350&fit=crop",
    available: true,
    capacity: "4 personnes",
    description: "Vue panoramique sur la ville"
  },
  {
    id: 3,
    name: "Table VIP",
    location: "Salon VIP",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=350&fit=crop",
    available: false,
    capacity: "6 personnes",
    description: "Service exclusif et intimité"
  },
  {
    id: 4,
    name: "Table Familiale",
    location: "Salle principale",
    image: "/familial.jpg",
    available: true,
    capacity: "8 personnes",
    description: "Idéale pour les repas en famille"
  },
  {
    id: 5,
    name: "Table Coin Fleuri",
    location: "Jardin intérieur",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=350&fit=crop",
    available: true,
    capacity: "4 personnes",
    description: "Ambiance nature et fleurs"
  },
  {
    id: 6,
    name: "Table Bar",
    location: "Bar lounge",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500&h=350&fit=crop",
    available: true,
    capacity: "2 personnes",
    description: "Parfaite pour un apéro"
  },
  {
    id: 7,
    name: "Table Chef's Table",
    location: "Vue cuisine",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=350&fit=crop",
    available: true,
    capacity: "6 personnes",
    description: "Découvrez les coulisses du chef"
  },
  {
    id: 8,
    name: "Table Privée",
    location: "Salon privé",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&h=350&fit=crop",
    available: true,
    capacity: "10 personnes",
    description: "Pour vos événements privés"
  },
  {
    id: 9,
    name: "Table Balcon",
    location: "Balcon",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=500&h=350&fit=crop",
    available: true,
    capacity: "2 personnes",
    description: "Vue imprenable sur la mer"
  },
  {
    id: 10,
    name: "Table Médiévale",
    location: "Salle thème",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=500&h=350&fit=crop",
    available: true,
    capacity: "12 personnes",
    description: "Ambiance unique et authentique"
  }
];

function Reservation() {
  const [tables, setTables] = useState(initialTables);
  const [message, setMessage] = useState("");

  const [selectedTable, setSelectedTable] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Obtenir la date minimale (aujourd'hui)
  const today = new Date().toISOString().split('T')[0];
  
  // Obtenir la date dans 30 jours maximum
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  const reserveTable = (table) => {
    if (!table.available) {
      setMessage("❌ Désolé, cette table est indisponible. Choisissez une autre.");
      return;
    }

    if (!date || !time) {
      setMessage("⚠️ Veuillez choisir une date et une heure.");
      return;
    }

    setTables((prev) =>
      prev.map((t) =>
        t.id === table.id ? { ...t, available: false } : t
      )
    );

    // Formater la date pour l'affichage
    const formattedDate = new Date(date).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    setMessage(`✅ Réservation confirmée pour ${table.name} le ${formattedDate} à ${time}`);
    setSelectedTable(table);
  };

  const cancelReservation = (id) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, available: true } : t
      )
    );

    setMessage("🧹 Réservation annulée avec succès.");
    setSelectedTable(null);
    setDate("");
    setTime("");
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroEmoji}>🍽️</span>
          <h1 style={styles.title}>Réservation de Tables</h1>
          <p style={styles.subtitle}>Choisissez votre table idéale pour une expérience unique</p>
          <div style={styles.heroDecoration}></div>
        </div>
      </div>

      <div style={styles.content}>
        {/* FORMULAIRE AVEC SÉLECTEURS AMÉLIORÉS */}
        <div style={styles.formCard}>
          <div style={styles.formHeader}>
            <span style={styles.formIcon}>📅</span>
            <h2 style={styles.formTitle}>Choisissez votre date et heure</h2>
          </div>
          
          {/* Affichage des valeurs sélectionnées */}
          {(date || time) && (
            <div style={styles.selectedInfo}>
              {date && (
                <div style={styles.selectedBadge}>
                  📅 {new Date(date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </div>
              )}
              {time && (
                <div style={styles.selectedBadge}>
                  ⏰ {time}
                </div>
              )}
            </div>
          )}
          
          <div style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <span style={styles.labelIcon}>📅</span> Date
              </label>
              <input 
                type="date" 
                value={date}
                min={today}
                max={maxDateStr}
                onChange={(e) => setDate(e.target.value)}
                style={styles.dateInput}
              />
              <small style={styles.inputHint}>Choisissez une date (aujourd'hui + 30 jours)</small>
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <span style={styles.labelIcon}>⏰</span> Heure
              </label>
              <input 
                type="time" 
                value={time}
                min="08:00"
                max="22:00"
                onChange={(e) => setTime(e.target.value)}
                style={styles.timeInput}
              />
              <small style={styles.inputHint}>Horaires : 08h00 - 22h00</small>
            </div>
          </div>
          
          {/* Boutons rapides pour les heures populaires */}
          <div style={styles.quickTimes}>
            <span style={styles.quickLabel}>Heures populaires :</span>
            <div style={styles.quickButtons}>
              {["12:00", "13:00", "19:00", "20:00"].map((quickTime) => (
                <button
                  key={quickTime}
                  style={styles.quickTimeBtn}
                  onClick={() => setTime(quickTime)}
                >
                  {quickTime}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MESSAGE */}
        {message && (
          <div style={styles.messageContainer}>
            <span style={styles.messageIcon}>{message.includes("✅") ? "✅" : message.includes("⚠️") ? "⚠️" : "ℹ️"}</span>
            <p style={styles.message}>{message}</p>
            {message.includes("✅") && (
              <button style={styles.closeMsg} onClick={() => setMessage("")}>✕</button>
            )}
          </div>
        )}

        {/* TABLES */}
        <div style={styles.tablesHeader}>
          <h2 style={styles.tablesTitle}>Nos Tables Disponibles</h2>
          <p style={styles.tablesSubtitle}>{tables.filter(t => t.available).length} tables disponibles</p>
        </div>

        <div style={styles.grid}>
          {tables.map((table) => (
            <div key={table.id} style={styles.card}>
              <div style={styles.imageWrapper}>
                <img src={table.image} alt={table.name} style={styles.image} />
                <div style={styles.capacityBadge}>
                  👥 {table.capacity}
                </div>
                <div style={styles.availabilityBadge}>
                  {table.available ? "🟢 Disponible" : "🔴 Occupée"}
                </div>
              </div>
              <div style={styles.cardContent}>
                <h3 style={styles.tableName}>{table.name}</h3>
                <div style={styles.locationInfo}>
                  <span style={styles.locationIcon}>📍</span>
                  <span style={styles.locationText}>{table.location}</span>
                </div>
                <p style={styles.tableDescription}>{table.description}</p>
                <div style={styles.buttonGroup}>
                  <button
                    onClick={() => reserveTable(table)}
                    style={styles.button}
                    disabled={!table.available}
                  >
                    Réserver 🪑
                  </button>
                  {!table.available && (
                    <button
                      onClick={() => cancelReservation(table.id)}
                      style={styles.cancel}
                    >
                      Annuler ❌
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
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
    padding: "clamp(30px, 8vw, 50px) 16px clamp(40px, 10vw, 60px)",
    textAlign: "center",
    borderRadius: "0 0 40px 40px",
    marginBottom: "30px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
    position: "relative",
    overflow: "hidden"
  },
  heroContent: {
    position: "relative",
    zIndex: 2
  },
  heroEmoji: {
    fontSize: "clamp(2.5rem, 10vw, 4rem)",
    display: "inline-block",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "50%",
    padding: "clamp(12px, 4vw, 20px)",
    backdropFilter: "blur(10px)",
    marginBottom: "12px",
    animation: "pulse 2s infinite"
  },
  title: {
    fontSize: "clamp(1.6rem, 7vw, 2.5rem)",
    fontWeight: "bold",
    color: "#fff",
    textShadow: "2px 2px 15px rgba(0,0,0,0.3)",
    margin: "12px 0 8px 0"
  },
  subtitle: {
    fontSize: "clamp(0.85rem, 4vw, 1.1rem)",
    color: "#fff",
    opacity: 0.95,
    margin: 0,
    padding: "0 10px"
  },
  heroDecoration: {
    position: "absolute",
    bottom: "-20px",
    left: 0,
    right: 0,
    height: "40px",
    background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
    borderRadius: "50% 50% 0 0",
    zIndex: 1
  },
  content: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 16px 50px"
  },
  formCard: {
    background: "rgba(30,30,30,0.8)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "clamp(16px, 5vw, 25px) clamp(16px, 5vw, 30px)",
    marginBottom: "25px",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  },
  formHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "16px",
    justifyContent: "center"
  },
  formIcon: {
    fontSize: "clamp(1.3rem, 6vw, 1.8rem)"
  },
  formTitle: {
    fontSize: "clamp(1rem, 5vw, 1.3rem)",
    color: "#fff",
    margin: 0
  },
  selectedInfo: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "15px",
    flexWrap: "wrap"
  },
  selectedBadge: {
    background: "rgba(211,47,47,0.3)",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "clamp(0.75rem, 3.5vw, 0.85rem)",
    color: "#ff6b6b",
    fontWeight: "500"
  },
  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "clamp(12px, 4vw, 20px)"
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  label: {
    fontSize: "clamp(0.75rem, 3.5vw, 0.85rem)",
    fontWeight: "600",
    color: "#ff6b6b",
    textTransform: "uppercase",
    letterSpacing: "1px",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },
  labelIcon: {
    fontSize: "1rem"
  },
  dateInput: {
    padding: "clamp(10px, 4vw, 12px) clamp(12px, 4vw, 16px)",
    borderRadius: "12px",
    border: "2px solid rgba(255,255,255,0.1)",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    fontSize: "clamp(0.9rem, 4vw, 1rem)",
    outline: "none",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    cursor: "pointer",
    WebkitAppearance: "none"
  },
  timeInput: {
    padding: "clamp(10px, 4vw, 12px) clamp(12px, 4vw, 16px)",
    borderRadius: "12px",
    border: "2px solid rgba(255,255,255,0.1)",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    fontSize: "clamp(0.9rem, 4vw, 1rem)",
    outline: "none",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    cursor: "pointer",
    WebkitAppearance: "none"
  },
  inputHint: {
    fontSize: "0.7rem",
    color: "#888",
    marginTop: "4px"
  },
  quickTimes: {
    marginTop: "16px",
    paddingTop: "12px",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap"
  },
  quickLabel: {
    fontSize: "0.75rem",
    color: "#999"
  },
  quickButtons: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap"
  },
  quickTimeBtn: {
    padding: "6px 14px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "20px",
    color: "#fff",
    fontSize: "0.8rem",
    cursor: "pointer",
    transition: "all 0.3s ease",
    touchAction: "manipulation"
  },
  messageContainer: {
    background: "rgba(211,47,47,0.2)",
    backdropFilter: "blur(10px)",
    borderRadius: "14px",
    padding: "12px 16px",
    marginBottom: "25px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid rgba(211,47,47,0.3)",
    position: "relative"
  },
  messageIcon: {
    fontSize: "clamp(1.2rem, 5vw, 1.5rem)"
  },
  message: {
    margin: 0,
    fontSize: "clamp(0.85rem, 4vw, 0.95rem)",
    color: "#fff",
    fontWeight: "500",
    flex: 1
  },
  closeMsg: {
    background: "none",
    border: "none",
    color: "#fff",
    fontSize: "1rem",
    cursor: "pointer",
    padding: "4px 8px",
    borderRadius: "50%",
    transition: "all 0.3s ease"
  },
  tablesHeader: {
    textAlign: "center",
    marginBottom: "25px"
  },
  tablesTitle: {
    fontSize: "clamp(1.3rem, 6vw, 1.8rem)",
    color: "#fff",
    margin: "0 0 6px 0"
  },
  tablesSubtitle: {
    fontSize: "clamp(0.8rem, 3.5vw, 0.9rem)",
    color: "#ff6b6b",
    margin: 0,
    fontWeight: "500"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "clamp(16px, 5vw, 30px)"
  },
  card: {
    background: "rgba(30,30,30,0.8)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    overflow: "hidden",
    transition: "all 0.3s ease",
    border: "1px solid rgba(255,255,255,0.1)",
    cursor: "pointer",
    touchAction: "manipulation"
  },
  imageWrapper: {
    position: "relative",
    overflow: "hidden",
    height: "clamp(160px, 30vw, 220px)"
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.5s ease"
  },
  capacityBadge: {
    position: "absolute",
    top: "12px",
    left: "12px",
    background: "rgba(0,0,0,0.75)",
    backdropFilter: "blur(5px)",
    padding: "4px 10px",
    borderRadius: "18px",
    fontSize: "clamp(0.65rem, 3vw, 0.75rem)",
    color: "#fff",
    fontWeight: "bold"
  },
  availabilityBadge: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "rgba(0,0,0,0.75)",
    backdropFilter: "blur(5px)",
    padding: "4px 10px",
    borderRadius: "18px",
    fontSize: "clamp(0.65rem, 3vw, 0.75rem)",
    fontWeight: "bold",
    color: "#fff"
  },
  cardContent: {
    padding: "clamp(14px, 4vw, 20px)"
  },
  tableName: {
    fontSize: "clamp(1rem, 5vw, 1.3rem)",
    fontWeight: "bold",
    color: "#fff",
    margin: "0 0 8px 0"
  },
  locationInfo: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "8px"
  },
  locationIcon: {
    fontSize: "clamp(0.8rem, 3.5vw, 0.9rem)"
  },
  locationText: {
    fontSize: "clamp(0.75rem, 3.5vw, 0.85rem)",
    color: "#ccc"
  },
  tableDescription: {
    fontSize: "clamp(0.75rem, 3.5vw, 0.85rem)",
    color: "#999",
    margin: "0 0 12px 0",
    lineHeight: "1.4"
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "8px",
    flexDirection: "column"
  },
  button: {
    width: "100%",
    padding: "clamp(10px, 4vw, 12px)",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "clamp(0.8rem, 4vw, 0.9rem)",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    touchAction: "manipulation"
  },
  cancel: {
    width: "100%",
    padding: "clamp(10px, 4vw, 12px)",
    background: "rgba(255,100,100,0.2)",
    color: "#ff6b6b",
    border: "1px solid rgba(255,100,100,0.3)",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "clamp(0.8rem, 4vw, 0.9rem)",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    touchAction: "manipulation"
  }
};

// Inject animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  
  .card:active {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.4);
    border-color: rgba(211,47,47,0.4);
  }
  
  .card:active img {
    transform: scale(1.05);
  }
  
  .dateInput:focus, .timeInput:focus {
    border-color: #d32f2f;
    box-shadow: 0 0 8px rgba(211,47,47,0.3);
    background: rgba(0,0,0,0.6);
  }
  
  .button:active:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(211,47,47,0.4);
  }
  
  .cancel:active {
    background: rgba(255,80,80,0.3);
    transform: translateY(-2px);
  }
  
  .quickTimeBtn:active {
    background: rgba(211,47,47,0.4);
    transform: translateY(-1px);
  }
  
  .closeMsg:active {
    background: rgba(255,255,255,0.2);
  }
  
  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  /* Style des inputs date et time natifs */
  input[type="date"]::-webkit-calendar-picker-indicator,
  input[type="time"]::-webkit-calendar-picker-indicator {
    filter: invert(1);
    cursor: pointer;
  }
  
  /* Mobile optimizations */
  @media (max-width: 480px) {
    .form {
      grid-template-columns: 1fr;
      gap: 12px;
    }
    
    .formHeader {
      flex-direction: column;
      gap: 8px;
    }
    
    .buttonGroup {
      flex-direction: column;
      gap: 8px;
    }
    
    .quickTimes {
      flex-direction: column;
      align-items: flex-start;
    }
  }
  
  @media (max-width: 380px) {
    .grid {
      grid-template-columns: 1fr;
      gap: 14px;
    }
    
    .imageWrapper {
      height: 180px;
    }
    
    .cardContent {
      padding: 12px;
    }
  }
  
  /* Better touch targets for mobile */
  button,
  .dateInput,
  .timeInput,
  .quickTimeBtn {
    min-height: 44px;
  }
  
  input, 
  button {
    font-size: 16px;
  }
  
  /* Remove tap highlight on mobile */
  * {
    -webkit-tap-highlight-color: transparent;
  }
  
  /* Smooth transitions */
  .card, .button, .cancel, .quickTimeBtn {
    transition: all 0.2s ease;
  }
`;
document.head.appendChild(styleSheet);

export default Reservation;