import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, fetchProducts } from "../features/productSlice.js";

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading, error, success } = useSelector((state) => state.products);
  const user = useSelector((state) => state.auth.user);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    if (!image) {
      setFormError("Please choose a product image.");
      return;
    }
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("image", image);

    const result = await dispatch(addProduct(formData));
    if (addProduct.fulfilled.match(result)) {
      setTitle("");
      setPrice("");
      setImage(null);
      event.target.reset();
    }
  };

  return (
    <main className="home-page">
      <section className="hero">
        <p className="eyebrow">DISCOVER YOUR NEXT FAVORITE</p>
        <h1>Simple shopping.<br /><span>Great finds.</span></h1>
        <p>Browse the latest products in our collection.</p>
      </section>

      {user && (
        <section className="create-section">
          <h2>Add a product</h2>
          <form className="product-form" onSubmit={handleSubmit}>
            <input aria-label="Product title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Product title" required />
            <input aria-label="Product price" type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" required />
            <input aria-label="Product image" type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} required />
            <button disabled={loading}>{loading ? "Saving..." : "Add product"}</button>
          </form>
          {(formError || error) && <p className="message error">{formError || error}</p>}
          {success && <p className="message success">Product added successfully.</p>}
        </section>
      )}

      <section className="catalog">
        <div className="section-heading">
          <div><p className="eyebrow">THE COLLECTION</p><h2>Our products</h2></div>
          <span>{items.length} items</span>
        </div>
        {error && !user && <p className="message error">{error}</p>}
        {loading && items.length === 0 ? <p>Loading products...</p> :
          items.length === 0 ? <p className="empty-state">No products yet. Sign in to add the first one.</p> :
          <div className="product-grid">
            {items.map((product) => (
              <article className="product-card" key={product._id}>
                <div className="product-image">
                  <img src={product.image} alt={product.title} loading="lazy" />
                </div>
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <p>₹{Number(product.price).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
                </div>
              </article>
            ))}
          </div>
        }
      </section>
    </main>
  );
};

export default Home;
