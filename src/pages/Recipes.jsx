import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const COLORS = {
  background: "#1E2939",
  primaryText: "#E1D6C6",
  secondaryDark: "#393532",
  secondaryDeep: "#231E39",
};

const LIMIT = 10;

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchRecipes = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://dummyjson.com/recipes?limit=${LIMIT}&skip=${skip}`
        );
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setRecipes(data.recipes || []);
          setTotal(data.total || 0);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchRecipes();
    return () => {
      cancelled = true;
    };
  }, [skip]);

  const currentPage = Math.floor(skip / LIMIT) + 1;
  const totalPages = Math.max(Math.ceil(total / LIMIT), 1);

  const goToPage = (page) => {
    const clamped = Math.min(Math.max(page, 1), totalPages);
    setSkip((clamped - 1) * LIMIT);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.background,
        color: COLORS.primaryText,
        padding: "32px 24px",
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h1
          style={{
            fontSize: 32,
            fontWeight: 700,
            marginBottom: 4,
            color: COLORS.primaryText,
          }}
        >
          Recipes
        </h1>
        <p
          style={{
            color: COLORS.primaryText,
            opacity: 0.6,
            marginBottom: 28,
            fontSize: 14,
          }}
        >
          {total} recipes found
        </p>

        {error && (
          <div
            style={{
              background: COLORS.secondaryDeep,
              border: `1px solid ${COLORS.secondaryDark}`,
              borderRadius: 10,
              padding: 16,
              marginBottom: 20,
            }}
          >
            Failed to load recipes: {error}
          </div>
        )}

        {loading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {Array.from({ length: LIMIT }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: 280,
                  borderRadius: 14,
                  background: COLORS.secondaryDark,
                  opacity: 0.5,
                }}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {recipes.map((recipe) => (            
              <NavLink to={`/recipes/${recipe.id}`}>
                <div
                key={recipe.id}
                style={{
                  background: COLORS.secondaryDark,
                  borderRadius: 14,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  border: `1px solid ${COLORS.secondaryDeep}`,
                }}
              >
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  style={{
                    width: "100%",
                    height: 150,
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    padding: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    flex: 1,
                  }}
                >
                  <h3
                    style={{
                      fontSize: 16,
                      fontWeight: 600,
                      margin: 0,
                      color: COLORS.primaryText,
                    }}
                  >
                    {recipe.name}
                  </h3>

                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      fontSize: 12,
                      opacity: 0.75,
                    }}
                  >
                    <span>{recipe.cuisine}</span>
                    <span>•</span>
                    <span>{recipe.difficulty}</span>
                    <span>•</span>
                    <span>{recipe.caloriesPerServing} cal</span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "auto",
                      paddingTop: 10,
                      fontSize: 13,
                    }}
                  >
                    <span
                      style={{
                        background: COLORS.secondaryDeep,
                        padding: "4px 10px",
                        borderRadius: 999,
                        fontWeight: 600,
                      }}
                    >
                      ★ {recipe.rating}
                    </span>
                    <span style={{ opacity: 0.6 }}>
                      {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                    </span>
                  </div>
                </div>
              </div>
              </NavLink>
            ))}
          </div>
        )}

        {!loading && !error && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 8,
              marginTop: 36,
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              style={pageBtnStyle(false, currentPage === 1)}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const page = i + 1;
              if (
                totalPages > 7 &&
                page !== 1 &&
                page !== totalPages &&
                Math.abs(page - currentPage) > 1
              ) {
                if (page === 2 || page === totalPages - 1) {
                  return (
                    <span key={page} style={{ padding: "0 4px", opacity: 0.5 }}>
                      …
                    </span>
                  );
                }
                return null;
              }
              return (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  style={pageBtnStyle(page === currentPage, false)}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={pageBtnStyle(false, currentPage === totalPages)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const pageBtnStyle = (active, disabled) => ({
  minWidth: 36,
  height: 36,
  padding: "0 10px",
  borderRadius: 8,
  border: `1px solid ${COLORS.secondaryDark}`,
  background: active ? COLORS.primaryText : COLORS.secondaryDark,
  color: active ? COLORS.background : COLORS.primaryText,
  fontWeight: active ? 700 : 500,
  cursor: disabled ? "not-allowed" : "pointer",
  opacity: disabled ? 0.4 : 1,
  fontSize: 14,
});

export default Recipes;