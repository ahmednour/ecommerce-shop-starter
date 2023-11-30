import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// import ProductProvider  from  ProductContext
import ProductProvider from './contexts/ProductContext'
// import SideBarProvider from SideBarContexts
import SidebarProvider from './contexts/SidebarContext'
// import cart context
import CartProvider from './contexts/CartContext'
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <SidebarProvider>
    <CartProvider>
      <ProductProvider>
        <React.StrictMode>
          <App />
        </React.StrictMode>
      </ProductProvider>
    </CartProvider>
  </SidebarProvider>


);
