import './ProductList.css'

function ProductList({ products, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="product-list-empty">
        <p>No products yet. Add your first product to get started!</p>
      </div>
    )
  }

  return (
    <div className="product-list">
      <h2>Products for Sale</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} />
              ) : (
                <div className="product-image-placeholder">
                  <span>📦</span>
                </div>
              )}
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-details">
                <span className="product-price">${product.price}</span>
                {product.stock && (
                  <span className="product-stock">Stock: {product.stock}</span>
                )}
              </div>
              <button 
                className="delete-product-btn"
                onClick={() => onDelete(product.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList

