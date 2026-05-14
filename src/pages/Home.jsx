import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import Loader from "../components/Loader";

const foodsData = [
  // ========== FAST-FOOD (10 plats) — URLs Unsplash confirmées ==========
  { id: 1,  name: "Burger Classique", price: 2500, category: "Fast-food", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=350&fit=crop", origin: null },
  { id: 2,  name: "Pizza Margherita", price: 5000, category: "Fast-food", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop", origin: null },
  { id: 3,  name: "Tacos Fajitas",    price: 3500, category: "Fast-food", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500&h=350&fit=crop", origin: null },
  { id: 4,  name: "Sandwich Mixte",   price: 2200, category: "Fast-food", image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&h=350&fit=crop", origin: null },
  { id: 5,  name: "Hot Dog",          price: 1800, category: "Fast-food", image: "https://images.unsplash.com/photo-1612392166886-ee8475b03af2?w=500&h=350&fit=crop", origin: null },
  { id: 6,  name: "Nuggets Poulet",   price: 2000, category: "Fast-food", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500&h=350&fit=crop", origin: null },
  { id: 7,  name: "Frites Maison",    price: 1200, category: "Fast-food", image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&h=350&fit=crop", origin: null },
  { id: 8,  name: "Onion Rings",      price: 1500, category: "Fast-food", image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&h=350&fit=crop", origin: null },
  { id: 9,  name: "Wrap Caesar",      price: 2800, category: "Fast-food", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&h=350&fit=crop", origin: null },
  { id: 10, name: "Panini Thon",      price: 2100, category: "Fast-food", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&h=350&fit=crop", origin: null },

  // ========== PLATS TRADITIONNELS ==========
  { id: 11, name: "Riz au Poisson",     price: 4500, category: "Plats traditionnels", image: "/riz.jpg", origin: "🇸🇳 Sénégal" },
  { id: 12, name: "Jollof Rice",        price: 4000, category: "Plats traditionnels", image: "/jollof.jpg", origin: "🇳🇬 Nigéria" },
  { id: 13, name: "Fufu & Sauce Gombo", price: 3800, category: "Plats traditionnels", image: "/fufu.jpg", origin: "🇨🇮 Côte d'Ivoire" },
  { id: 14, name: "Ragoût de Feuilles", price: 4200, category: "Plats traditionnels", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&h=350&fit=crop", origin: "🇨🇲 Cameroun" },
  { id: 15, name: "Poulet Sauce Tomate",price: 4800, category: "Plats traditionnels", image: "/tomate.jpg", origin: "🇨🇲 Cameroun" },
  { id: 16, name: "Alloco",             price: 2000, category: "Plats traditionnels", image: "/alloco.jpg", origin: "🇨🇮 Côte d'Ivoire" },
  { id: 17, name: "Yassa Poulet",       price: 4300, category: "Plats traditionnels", image: "/yassa.jpg", origin: "🇸🇳 Sénégal" },
  { id: 18, name: "Brochettes",         price: 2800, category: "Plats traditionnels", image: "/brochettes.jpg", origin: "🇳🇪 Niger" },
  { id: 19, name: "Sauce Arachide",     price: 3500, category: "Plats traditionnels", image: "/sauce.jpg", origin: "🇨🇬 Congo" },
  { id: 20, name: "Couscous Royal",     price: 5200, category: "Plats traditionnels", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&h=350&fit=crop", origin: "🇲🇦 Maroc" },

  // ========== BOISSONS ==========
  { id: 21, name: "Jus de Bissap",    price: 1200, category: "Boissons", image: "/bissap.jpg", origin: null },
  { id: 22, name: "Jus de Gingembre", price: 1200, category: "Boissons", image: "/gingimbre.jpg", origin: null },
  { id: 23, name: "Coca-Cola",        price: 800,  category: "Boissons", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&h=350&fit=crop", origin: null },
  { id: 24, name: "Fanta Orange",     price: 800,  category: "Boissons", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=500&h=350&fit=crop", origin: null },
  { id: 25, name: "Sprite",           price: 800,  category: "Boissons", image: "/sprite.jpg", origin: null },
  { id: 26, name: "Eau Minérale",     price: 500,  category: "Boissons", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&h=350&fit=crop", origin: null },
  { id: 27, name: "Jus d'Orange",     price: 1500, category: "Boissons", image: "/orange.jpg", origin: null },
  { id: 28, name: "Jus d'Ananas",     price: 1500, category: "Boissons", image: "/ananas.jpg", origin: null },
  { id: 29, name: "Lait Fraise",      price: 1800, category: "Boissons", image: "/lait.jpg", origin: null },
  { id: 30, name: "Thé à la Menthe",  price: 1000, category: "Boissons", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500&h=350&fit=crop", origin: null },

  // ========== DESSERTS ==========
  { id: 31, name: "Glace Vanille",       price: 1500, category: "Dessert", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500&h=350&fit=crop", origin: null },
  { id: 32, name: "Fondant au Chocolat", price: 2000, category: "Dessert", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&h=350&fit=crop", origin: null },
  { id: 33, name: "Tiramisu",           price: 2200, category: "Dessert", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=350&fit=crop", origin: null },
  { id: 34, name: "Crème Brûlée",       price: 2100, category: "Dessert", image: "/creme.jpg", origin: null },
  { id: 35, name: "Mousse au Chocolat", price: 1800, category: "Dessert", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&h=350&fit=crop", origin: null },
  { id: 36, name: "Cheesecake",         price: 2300, category: "Dessert", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=350&fit=crop", origin: null },
  { id: 37, name: "Tarte aux Pommes",   price: 1900, category: "Dessert", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=500&h=350&fit=crop", origin: null },
  { id: 38, name: "Profiteroles",       price: 2400, category: "Dessert", image: "https://images.unsplash.com/photo-1509461399763-ae67a981b254?w=500&h=350&fit=crop", origin: null },
  { id: 39, name: "Macarons",           price: 2000, category: "Dessert", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&h=350&fit=crop", origin: null },
  { id: 40, name: "Pancakes",           price: 1700, category: "Dessert", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500&h=350&fit=crop", origin: null },
];

function Home() {
  const { addToCart } = useContext(CartContext);

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // ✅ loader petit uniquement recherche
  const [searchLoading, setSearchLoading] = useState(false);

  // ✅ suggestions auto
  const [suggestions, setSuggestions] = useState([]);

  const categories = ["All", "Fast-food", "Plats traditionnels", "Boissons", "Dessert"];

  // ✅ MENU DIRECT SANS RELOADER AU RETOUR
  useEffect(() => {
    setFoods(foodsData);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // ✅ RECHERCHE FLUIDE
  const handleSearch = (value) => {
    setSearch(value);

    // suggestions instantanées
    if (value.trim() !== "") {
      const matches = foodsData
        .filter((food) =>
          food.name.toLowerCase().includes(value.toLowerCase())
        )
        .slice(0, 5);

      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }

    // petit loader discret
    setSearchLoading(true);

    clearTimeout(window.searchTimer);

    window.searchTimer = setTimeout(() => {
      setSearchLoading(false);
    }, 800);
  };

  const handleCategory = (cat) => {
    setCategory(cat);
  };

  const filteredFoods = foods.filter((food) => {
    return (
      (category === "All" || food.category === category) &&
      food.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  if (loading) {
    return <Loader text="Chargement du menu 🍽️..." />;
  }

  return (
    <div style={styles.container}>
      {/* Hero Section avec design moderne */}
      <div style={styles.hero}>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContent}>
          <div style={styles.logoWrapper}>
            {/* Logo avec votre image depuis le dossier public */}
            <div style={styles.logoIcon}>
              <img 
                src="/Asma's Food Logo.png" 
                alt="Asma's Food Logo" 
                style={styles.logoImage}
              />
            </div>
            
            <div style={styles.logoTextWrapper}>
              <h1 style={styles.logoText}>Asma's Food</h1>
              <div style={styles.logoUnderline}></div>
            </div>
          </div>
          <p style={styles.slogan}>"Ici on cuisine avec le cœur" ❤️</p>
          
          {/* Statistiques */}
          <div style={styles.stats}>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>40+</span>
              <span style={styles.statLabel}>Plats</span>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>10+</span>
              <span style={styles.statLabel}>Catégories</span>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>100%</span>
              <span style={styles.statLabel}>Fait maison</span>
            </div>
          </div>
        </div>
        
        {/* Vague décorative */}
        <svg style={styles.wave} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#0a0a0a" fillOpacity="1" d="M0,256L48,240C96,224,192,192,288,186.7C384,181,480,203,576,208C672,213,768,203,864,192C960,181,1056,171,1152,176C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
        </svg>
      </div>

      <div style={styles.content}>
        {/* Barre de recherche améliorée */}
        <div style={styles.searchWrapper}>
          <div style={styles.searchContainer}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              placeholder="Rechercher un plat..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              style={styles.search}
            />
            {search && (
              <button 
                style={styles.clearSearch}
                onClick={() => handleSearch("")}
              >
                ✕
              </button>
            )}
          </div>

          {/* Petit loader élégant */}
          {searchLoading && (
            <div style={styles.searchLoader}>
              <div style={styles.loaderDot}></div>
              <div style={styles.loaderDot}></div>
              <div style={styles.loaderDot}></div>
            </div>
          )}

          {/* Suggestions compactes et élégantes */}
          {suggestions.length > 0 && search.trim() !== "" && (
            <div style={styles.suggestionsBox}>
              {suggestions.map((item, index) => (
                <div
                  key={item.id}
                  style={{
                    ...styles.suggestionItem,
                    borderBottom: index === suggestions.length - 1 ? "none" : "1px solid rgba(255,255,255,0.1)"
                  }}
                  onClick={() => {
                    setSearch(item.name);
                    setSuggestions([]);
                  }}
                >
                  <span style={styles.suggestionIcon}>🍽️</span>
                  <span style={styles.suggestionText}>{item.name}</span>
                  <span style={styles.suggestionPrice}>{item.price.toLocaleString()} FCFA</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Catégories avec animation - version mobile responsive */}
        <div style={styles.categories}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              style={{
                ...styles.catBtn,
                background: category === cat ? "linear-gradient(135deg, #d32f2f, #b71c1c)" : "rgba(255,255,255,0.05)",
                color: category === cat ? "#fff" : "rgba(255,255,255,0.7)",
                border: category === cat ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {cat === "All" && "🍽️ "}
              {cat === "Fast-food" && "🍔 "}
              {cat === "Plats traditionnels" && "🍲 "}
              {cat === "Boissons" && "🥤 "}
              {cat === "Dessert" && "🍰 "}
              <span style={styles.catText}>{cat}</span>
            </button>
          ))}
        </div>

        {/* Grille des plats - version mobile responsive */}
        <div style={styles.grid}>
          {filteredFoods.map((food, index) => (
            <div 
              key={food.id} 
              style={styles.card}
              className="food-card"
            >
              <div style={styles.imageWrapper}>
                <img src={food.image} alt={food.name} style={styles.image} />
                <div style={styles.imageOverlay}></div>
                {food.origin && <span style={styles.originBadge}>{food.origin}</span>}
              </div>

              <div style={styles.cardContent}>
                <h3 style={styles.foodName}>{food.name}</h3>
                <div style={styles.priceWrapper}>
                  <span style={styles.priceSymbol}>💰</span>
                  <p style={styles.price}>{food.price.toLocaleString()} FCFA</p>
                </div>

                <button
                  onClick={() => addToCart(food)}
                  style={styles.button}
                >
                  <span>Commander</span>
                  <span style={styles.buttonIcon}>🛒</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Message si aucun résultat */}
        {filteredFoods.length === 0 && (
          <div style={styles.noResults}>
            <div style={styles.noResultsIcon}>😢</div>
            <p style={styles.noResultsText}>Aucun plat trouvé</p>
            <button 
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              style={styles.resetBtn}
            >
              Voir tout le menu
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerLogo}>
            <div style={styles.footerLogoIcon}>🍲</div>
            <span style={styles.footerLogoText}>Asma's Food</span>
          </div>
          <p style={styles.footerText}>© 2024 Asma's Food - Tous droits réservés</p>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
    fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif",
    position: "relative",
    overflowX: "hidden"
  },

  hero: {
    position: "relative",
    background: "linear-gradient(135deg, #d32f2f 0%, #8b0000 50%, #d32f2f 100%)",
    minHeight: "380px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: "20px"
  },

  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.3) 100%)",
    pointerEvents: "none"
  },

  heroContent: {
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    padding: "50px 16px",
    maxWidth: "800px",
    margin: "0 auto",
    width: "100%"
  },

  logoWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    marginBottom: "15px",
    flexWrap: "wrap"
  },

  logoIcon: {
    background: "rgba(255,255,255,0.15)",
    borderRadius: "16px",
    padding: "8px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "55px",
    height: "55px"
  },

  logoImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    borderRadius: "10px"
  },

  logoTextWrapper: {
    textAlign: "center"
  },

  logoText: {
    fontSize: "clamp(1.8rem, 7vw, 2.8rem)",
    fontWeight: "bold",
    color: "#fff",
    textShadow: "2px 2px 10px rgba(0,0,0,0.3)",
    margin: 0,
    letterSpacing: "-0.5px",
    background: "linear-gradient(135deg, #fff, #ffe0e0)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    lineHeight: 1.2
  },

  logoUnderline: {
    width: "80%",
    height: "2px",
    background: "linear-gradient(90deg, transparent, #fff, transparent)",
    margin: "6px auto 0",
    borderRadius: "2px"
  },

  slogan: {
    fontSize: "clamp(0.9rem, 4vw, 1.1rem)",
    color: "#fff",
    fontStyle: "italic",
    marginTop: "10px",
    opacity: 0.95
  },

  stats: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    marginTop: "25px",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "50px",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.2)",
    flexWrap: "wrap"
  },

  statItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "3px"
  },

  statNumber: {
    fontSize: "clamp(1rem, 4vw, 1.3rem)",
    fontWeight: "bold",
    color: "#fff"
  },

  statLabel: {
    fontSize: "clamp(0.65rem, 3vw, 0.75rem)",
    color: "rgba(255,255,255,0.8)"
  },

  statDivider: {
    width: "1px",
    height: "30px",
    background: "rgba(255,255,255,0.3)"
  },

  wave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    pointerEvents: "none",
    height: "50px"
  },

  content: {
    padding: "0 12px 40px",
    maxWidth: "1400px",
    margin: "0 auto",
    position: "relative",
    zIndex: 2
  },

  searchWrapper: {
    position: "relative",
    marginBottom: "30px"
  },

  searchContainer: {
    position: "relative",
    maxWidth: "100%",
    margin: "0 auto"
  },

  searchIcon: {
    position: "absolute",
    left: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    fontSize: "1rem",
    color: "#999",
    pointerEvents: "none",
    zIndex: 2
  },

  search: {
    width: "100%",
    padding: "14px 45px 14px 42px",
    fontSize: "16px",
    borderRadius: "50px",
    border: "2px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    outline: "none",
    transition: "all 0.3s ease",
    backdropFilter: "blur(10px)",
    WebkitAppearance: "none"
  },

  clearSearch: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "rgba(255,255,255,0.1)",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    borderRadius: "50%",
    width: "26px",
    height: "26px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    transition: "all 0.2s ease"
  },

  searchLoader: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginTop: "10px"
  },

  loaderDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#d32f2f",
    animation: "bounce 1.4s infinite ease-in-out both"
  },

  suggestionsBox: {
    position: "absolute",
    top: "60px",
    left: "0",
    right: "0",
    background: "rgba(30,30,30,0.98)",
    backdropFilter: "blur(10px)",
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
    zIndex: 100
  },

  suggestionItem: {
    padding: "10px 15px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.2s ease"
  },

  suggestionIcon: {
    fontSize: "1rem"
  },

  suggestionText: {
    flex: 1,
    fontSize: "0.85rem"
  },

  suggestionPrice: {
    fontSize: "0.75rem",
    color: "#ff6b6b",
    fontWeight: "bold"
  },

  categories: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "25px",
    justifyContent: "center"
  },

  catBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "clamp(0.7rem, 3.5vw, 0.8rem)",
    transition: "all 0.2s ease",
    backdropFilter: "blur(10px)",
    fontFamily: "inherit",
    whiteSpace: "nowrap",
    display: "flex",
    alignItems: "center",
    gap: "4px"
  },

  catText: {
    fontSize: "clamp(0.7rem, 3.5vw, 0.8rem)"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
    gap: "12px"
  },

  card: {
    background: "rgba(30,30,30,0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "14px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    transition: "all 0.2s ease",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.1)"
  },

  imageWrapper: {
    position: "relative",
    overflow: "hidden",
    height: "130px"
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.3s ease"
  },

  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 100%)"
  },

  originBadge: {
    position: "absolute",
    bottom: "6px",
    right: "6px",
    background: "rgba(0,0,0,0.75)",
    backdropFilter: "blur(4px)",
    padding: "3px 8px",
    borderRadius: "12px",
    fontSize: "0.6rem",
    color: "#fff",
    fontWeight: "bold"
  },

  cardContent: {
    padding: "10px"
  },

  foodName: {
    fontSize: "clamp(0.8rem, 4vw, 0.9rem)",
    fontWeight: "bold",
    color: "#fff",
    margin: "0 0 6px 0",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },

  priceWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    marginBottom: "8px"
  },

  priceSymbol: {
    fontSize: "0.7rem"
  },

  price: {
    fontSize: "clamp(0.85rem, 4vw, 0.95rem)",
    color: "#ff6b6b",
    fontWeight: "bold",
    margin: 0
  },

  button: {
    width: "100%",
    padding: "8px",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "clamp(0.7rem, 3.5vw, 0.8rem)",
    transition: "all 0.2s ease",
    fontFamily: "inherit",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px"
  },

  buttonIcon: {
    fontSize: "0.85rem"
  },

  noResults: {
    textAlign: "center",
    padding: "50px 20px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "16px",
    margin: "30px 0"
  },

  noResultsIcon: {
    fontSize: "3rem",
    marginBottom: "12px"
  },

  noResultsText: {
    fontSize: "1rem",
    color: "#fff",
    marginBottom: "15px"
  },

  resetBtn: {
    padding: "10px 20px",
    background: "linear-gradient(135deg, #d32f2f, #b71c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: "bold"
  },

  footer: {
    background: "rgba(0,0,0,0.5)",
    marginTop: "40px",
    padding: "25px 16px",
    borderTop: "1px solid rgba(255,255,255,0.1)"
  },

  footerContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center"
  },

  footerLogo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "8px"
  },

  footerLogoIcon: {
    fontSize: "1.2rem"
  },

  footerLogoText: {
    fontSize: "1rem",
    fontWeight: "bold",
    color: "#fff"
  },

  footerText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: "0.7rem"
  }
};

// Ajout des animations globales
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes bounce {
    0%, 80%, 100% {
      transform: scale(0);
    }
    40% {
      transform: scale(1);
    }
  }

  .food-card:active {
    transform: scale(0.98);
  }

  .food-card:active img {
    transform: scale(1.05);
  }

  /* Smooth scroll */
  html {
    scroll-behavior: smooth;
  }

  /* Meilleur touch pour mobile */
  button, .catBtn, .suggestionItem {
    touch-action: manipulation;
  }

  /* Ajustements pour très petits écrans */
  @media (max-width: 380px) {
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 10px;
    }
    
    .imageWrapper {
      height: 110px;
    }
    
    .catBtn {
      padding: 6px 12px;
    }
  }
`;
document.head.appendChild(styleSheet);

export default Home;