# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

const handleAddToCart = (product) =>{
    setCartItems((prev)=>{
      const existing = prev.find((item)=> item.id === product.id);
      if (existing) {
        return prev.map((item)=>
        item.id === product.id ? {...item, qty:item.qty + 1} :item );
      }
      return [ ...prev, {...product, qty:1}];
    });
  }

  const handleRemoveFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };


  const handleUpdateQty = (productId, change) => {
    setCartItems((prev) =>
      prev.map((item) =>
          item.id === productId ? { ...item, qty: item.qty + change } : item
        )
        .filter((item) => item.qty > 0) 
    );
  };

