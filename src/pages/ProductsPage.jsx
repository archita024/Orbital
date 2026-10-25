import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Filter, SlidersHorizontal, Sparkles, ArrowUpDown, RefreshCw } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Search, filter, and sorting states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured"); // 'featured' | 'price-asc' | 'price-desc' | 'name-asc'
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sync with URL query parameters (e.g. ?id=sky-orb or ?category=Spacecraft)
  useEffect(() => {
    const productId = searchParams.get("id");
    const categoryParam = searchParams.get("category");

    if (productId) {
      const match = products.find((p) => p.id === productId);
      if (match) setSelectedProduct(match);
    }

    if (categoryParam && categories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  // Handle category change and reflect in URL
  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ ...Object.fromEntries(searchParams), category: cat });
    }
  };

  // Filter and sort computation
  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        const matchesCategory =
          selectedCategory === "All" || item.category === selectedCategory;
        const matchesQuery =
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.rawPrice - b.rawPrice;
        if (sortBy === "price-desc") return b.rawPrice - a.rawPrice;
        if (sortBy === "name-asc") return a.name.localeCompare(b.name);
        // Default: featured first, then name
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return (a.featuredOrder || 99) - (b.featuredOrder || 99);
      });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div style={{ paddingTop: "120px", paddingBottom: "100px", minHeight: "100vh" }}>
      <div className="container-custom">
        {/* Page Header */}
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 40px" }}>
          <div className="eyebrow" style={{ justifyContent: "center", marginBottom: "8px" }}>
            ORBITAL COLLECTION CATALOGUE
          </div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)",
              fontWeight: "800",
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
              marginBottom: "14px"
            }}
          >
            Cosmic Technology & Collectibles
          </h1>
          <p style={{ color: "var(--color-muted-text)", fontSize: "1rem", lineHeight: "1.6" }}>
            Explore our curated showcase of 14 conceptual space exploration instruments, vehicles,
            and luxury educational artifacts. All items are labeled with concept demonstration prices.
          </p>
        </div>

        {/* Filter & Search Bar Panel */}
        <div
          className="glass-panel"
          style={{
            padding: "20px 24px",
            borderRadius: "20px",
            border: "1px solid rgba(130, 180, 255, 0.2)",
            background: "rgba(8, 13, 27, 0.75)",
            marginBottom: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "18px"
          }}
        >
          {/* Top Row: Search Input + Sort Dropdown */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px"
            }}
          >
            {/* Search Input */}
            <div
              style={{
                position: "relative",
                flexGrow: 1,
                maxWidth: "520px",
                minWidth: "260px"
              }}
            >
              <Search
                size={18}
                color="var(--color-cyan)"
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none"
                }}
              />
              <input
                type="text"
                placeholder="Search by product name, spacecraft, instrument..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass-input"
                style={{
                  width: "100%",
                  paddingLeft: "42px",
                  paddingRight: "16px",
                  height: "46px"
                }}
                aria-label="Search products"
              />
            </div>

            {/* Sorting Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.82rem",
                  color: "var(--color-muted-text)",
                  fontFamily: "var(--font-heading)"
                }}
              >
                <ArrowUpDown size={15} color="var(--color-cyan)" />
                <span>Sort by:</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="glass-input"
                style={{
                  height: "44px",
                  padding: "0 14px",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  background: "rgba(11, 18, 36, 0.85)"
                }}
                aria-label="Sort products"
              >
                <option value="featured">Featured Priority</option>
                <option value="price-asc">Concept Price: Low to High</option>
                <option value="price-desc">Concept Price: High to Low</option>
                <option value="name-asc">Product Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Bottom Row: Category Filter Pills */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              overflowX: "auto",
              paddingBottom: "6px"
            }}
          >
            <span
              style={{
                fontSize: "0.74rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--color-muted-text)",
                fontFamily: "var(--font-heading)",
                marginRight: "6px",
                flexShrink: 0
              }}
            >
              Categories:
            </span>

            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "10px",
                    fontSize: "0.8rem",
                    fontFamily: "var(--font-heading)",
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                    background: isActive
                      ? "rgba(88, 230, 255, 0.2)"
                      : "rgba(17, 27, 53, 0.5)",
                    color: isActive ? "var(--color-cyan)" : "var(--color-muted-text)",
                    border: isActive
                      ? "1px solid var(--color-cyan)"
                      : "1px solid rgba(130, 180, 255, 0.14)",
                    boxShadow: isActive ? "0 0 15px rgba(88, 230, 255, 0.15)" : "none",
                    transition: "all 0.2s ease"
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter & Active Filter Reset */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
            fontSize: "0.85rem",
            color: "var(--color-muted-text)"
          }}
        >
          <div>
            Showing <strong style={{ color: "#FFFFFF" }}>{filteredProducts.length}</strong> of{" "}
            <strong>{products.length}</strong> concept products
            {selectedCategory !== "All" && (
              <span>
                {" "}
                in <span style={{ color: "var(--color-cyan)" }}>"{selectedCategory}"</span>
              </span>
            )}
            {searchQuery && (
              <span>
                {" "}
                matching <span style={{ color: "var(--color-cyan)" }}>"{searchQuery}"</span>
              </span>
            )}
          </div>

          {(selectedCategory !== "All" || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
                searchParams.delete("category");
                setSearchParams(searchParams);
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "none",
                border: "none",
                color: "var(--color-cyan)",
                fontSize: "0.8rem",
                fontFamily: "var(--font-heading)",
                cursor: "pointer"
              }}
            >
              <RefreshCw size={12} />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
              gap: "28px"
            }}
          >
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onSelect={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
        ) : (
          <div
            className="glass-panel"
            style={{
              padding: "60px 24px",
              textAlign: "center",
              borderRadius: "20px",
              marginTop: "20px"
            }}
          >
            <Sparkles size={40} color="var(--color-cyan)" style={{ marginBottom: "16px" }} />
            <h3 style={{ fontSize: "1.4rem", color: "#FFFFFF", marginBottom: "8px" }}>
              No products found
            </h3>
            <p style={{ color: "var(--color-muted-text)", marginBottom: "20px" }}>
              We couldn't find any products matching your search criteria.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="btn-primary"
              style={{ margin: "0 auto" }}
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          allProducts={products}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}
    </div>
  );
}
