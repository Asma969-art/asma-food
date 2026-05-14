import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé ✅ (simulation)");
    console.log(form);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroEmoji}>📞</span>
          <h1 style={styles.title}>Contactez-nous</h1>
          <p style={styles.subtitle}>
            Asma's Food 🍽️ - Nous sommes à votre écoute
          </p>
          <div style={styles.heroDecoration}></div>
        </div>
      </div>

      <div style={styles.content}>
        {/* INFOS - Cartes avec icônes */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.cardIcon}>📍</div>
            <h3 style={styles.cardTitle}>Adresse</h3>
            <p style={styles.cardText}>Lomé, Togo - Quartier commercial</p>
          </div>

          <div style={styles.card}>
            <div style={styles.cardIcon}>📞</div>
            <h3 style={styles.cardTitle}>Téléphone</h3>
            <p style={styles.cardText}>+228 90 00 00 00</p>
          </div>

          <div style={styles.card}>
            <div style={styles.cardIcon}>📧</div>
            <h3 style={styles.cardTitle}>Email</h3>
            <p style={styles.cardText}>contact@asmasfood.com</p>
          </div>

          <div style={styles.card}>
            <div style={styles.cardIcon}>🕒</div>
            <h3 style={styles.cardTitle}>Horaires</h3>
            <p style={styles.cardText}>Lun - Dim : 08h - 22h</p>
          </div>
        </div>

        {/* RÉSEAUX SOCIAUX */}
        <div style={styles.social}>
          <h2 style={styles.socialTitle}>Suivez-nous 📱</h2>
          <div style={styles.socialLinks}>
            <a href="#" style={styles.socialLink}>
              <span style={styles.socialIcon}>📸</span> Instagram
            </a>
            <a href="#" style={styles.socialLink}>
              <span style={styles.socialIcon}>🎵</span> TikTok
            </a>
            <a href="#" style={styles.socialLink}>
              <span style={styles.socialIcon}>📘</span> Facebook
            </a>
          </div>
        </div>

        {/* FORMULAIRE */}
        <div style={styles.formContainer}>
          <div style={styles.formHeader}>
            <span style={styles.formEmoji}>✉️</span>
            <h2 style={styles.formTitle}>Envoyer un message</h2>
            <p style={styles.formSubtitle}>Nous vous répondrons dans les meilleurs délais</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Nom complet</label>
              <input
                name="name"
                placeholder="Votre nom"
                value={form.name}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
              <input
                name="email"
                placeholder="Votre email"
                value={form.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Message</label>
              <textarea
                name="message"
                placeholder="Votre message..."
                value={form.message}
                onChange={handleChange}
                style={styles.textarea}
                required
              />
            </div>

            <button type="submit" style={styles.button}>
              <span>Envoyer</span> 🚀
            </button>
          </form>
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
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 16px 50px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "clamp(12px, 4vw, 25px)",
    marginBottom: "clamp(30px, 8vw, 50px)"
  },
  card: {
    background: "rgba(30,30,30,0.8)",
    backdropFilter: "blur(10px)",
    padding: "clamp(16px, 5vw, 25px) clamp(12px, 4vw, 20px)",
    borderRadius: "20px",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.1)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    touchAction: "manipulation"
  },
  cardIcon: {
    fontSize: "clamp(1.8rem, 7vw, 2.5rem)",
    marginBottom: "10px"
  },
  cardTitle: {
    fontSize: "clamp(1rem, 4.5vw, 1.3rem)",
    fontWeight: "bold",
    color: "#fff",
    margin: "0 0 8px 0"
  },
  cardText: {
    fontSize: "clamp(0.75rem, 3.5vw, 0.95rem)",
    color: "#ccc",
    margin: 0,
    lineHeight: 1.4
  },
  social: {
    textAlign: "center",
    marginBottom: "clamp(30px, 8vw, 50px)",
    padding: "clamp(20px, 6vw, 30px) 16px",
    background: "rgba(30,30,30,0.6)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.1)"
  },
  socialTitle: {
    fontSize: "clamp(1.3rem, 6vw, 1.8rem)",
    color: "#fff",
    margin: "0 0 15px 0"
  },
  socialLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "clamp(12px, 4vw, 25px)",
    flexWrap: "wrap"
  },
  socialLink: {
    textDecoration: "none",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "clamp(0.85rem, 4vw, 1.1rem)",
    padding: "clamp(8px, 3vw, 12px) clamp(16px, 5vw, 25px)",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    borderRadius: "50px",
    transition: "all 0.3s ease",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    boxShadow: "0 4px 15px rgba(211,47,47,0.3)",
    touchAction: "manipulation"
  },
  socialIcon: {
    fontSize: "clamp(1rem, 4vw, 1.2rem)"
  },
  formContainer: {
    background: "rgba(30,30,30,0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "clamp(20px, 6vw, 30px)",
    padding: "clamp(20px, 6vw, 40px) clamp(16px, 5vw, 40px)",
    border: "1px solid rgba(255,255,255,0.15)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
  },
  formHeader: {
    textAlign: "center",
    marginBottom: "clamp(20px, 6vw, 30px)"
  },
  formEmoji: {
    fontSize: "clamp(2rem, 8vw, 3rem)",
    display: "inline-block",
    marginBottom: "8px"
  },
  formTitle: {
    fontSize: "clamp(1.3rem, 6vw, 1.8rem)",
    color: "#fff",
    margin: "0 0 8px 0"
  },
  formSubtitle: {
    fontSize: "clamp(0.8rem, 3.5vw, 0.9rem)",
    color: "#999",
    margin: 0
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  label: {
    fontSize: "clamp(0.8rem, 3.5vw, 0.9rem)",
    fontWeight: "600",
    color: "#ff6b6b",
    textTransform: "uppercase",
    letterSpacing: "1px"
  },
  input: {
    padding: "clamp(12px, 4vw, 14px) clamp(14px, 4vw, 18px)",
    borderRadius: "12px",
    border: "2px solid rgba(255,255,255,0.1)",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    fontSize: "clamp(0.9rem, 4vw, 1rem)",
    outline: "none",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    WebkitAppearance: "none"
  },
  textarea: {
    padding: "clamp(12px, 4vw, 14px) clamp(14px, 4vw, 18px)",
    borderRadius: "12px",
    border: "2px solid rgba(255,255,255,0.1)",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    fontSize: "clamp(0.9rem, 4vw, 1rem)",
    minHeight: "100px",
    outline: "none",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    resize: "vertical",
    WebkitAppearance: "none"
  },
  button: {
    padding: "clamp(12px, 4vw, 14px) clamp(20px, 6vw, 28px)",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "50px",
    fontSize: "clamp(0.95rem, 4.5vw, 1.1rem)",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontFamily: "inherit",
    boxShadow: "0 4px 15px rgba(211,47,47,0.3)",
    width: "100%",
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
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .card:active {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.4);
    border-color: rgba(211,47,47,0.5);
  }
  
  .socialLink:active {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(211,47,47,0.5);
  }
  
  .input:focus, .textarea:focus {
    border-color: #d32f2f;
    box-shadow: 0 0 8px rgba(211,47,47,0.3);
    background: rgba(0,0,0,0.6);
  }
  
  .button:active {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(211,47,47,0.5);
  }
  
  /* Mobile optimizations */
  @media (max-width: 480px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
    
    .socialLinks {
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    
    .socialLink {
      width: 100%;
      max-width: 250px;
      justify-content: center;
    }
  }
  
  @media (max-width: 380px) {
    .grid {
      gap: 10px;
    }
    
    .card {
      padding: 12px 8px;
    }
    
    .cardTitle {
      font-size: 0.85rem;
    }
    
    .cardText {
      font-size: 0.7rem;
    }
    
    .formContainer {
      padding: 16px;
    }
  }
  
  /* Better touch targets for mobile */
  button, 
  .socialLink,
  .card {
    min-height: 44px;
  }
  
  input, 
  textarea {
    font-size: 16px;
  }
  
  /* Remove tap highlight on mobile */
  * {
    -webkit-tap-highlight-color: transparent;
  }
  
  /* Smooth transitions */
  .card, .socialLink, .button {
    transition: all 0.2s ease;
  }
`;
document.head.appendChild(styleSheet);

export default Contact;