import { useState } from 'react'
import './App.css'
import ProductList from './components/ProductList'
import AddProductForm from './components/AddProductForm'
import ContactInfo from './components/ContactInfo'

function App() {
  const [products, setProducts] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)

  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      ...product
    }
    setProducts([...products, newProduct])
    setShowAddForm(false)
  }

  const deleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id))
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>🛍️ My Shop</h1>
        <button 
          className="add-product-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : '+ Add Product'}
        </button>
      </header>

      <main className="app-main">
        {showAddForm && (
          <AddProductForm 
            onAdd={addProduct} 
            onCancel={() => setShowAddForm(false)}
          />
        )}

        <ProductList 
          products={products} 
          onDelete={deleteProduct}
        />

        <ContactInfo />
      </main>
    </div>
  )
}

export default App
