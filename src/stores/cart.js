import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [
      {
        id: '1',
        name: 'Sepatu Sneakers Premium',
        price: 350000,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        qty: 2
      },
      {
        id: '2',
        name: 'Tas Ransel Modern',
        price: 250000,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        qty: 1
      },
      {
        id: '3',
        name: 'Jam Tangan Elegant',
        price: 450000,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        qty: 1
      }
    ]
  }),

  getters: {
    totalPrice: (state) => {
      return state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    }
  },

  actions: {
    addToCart(product) {
      const exist = this.items.find(i => i.id === product.id);
      if (exist) {
        exist.qty++;
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || null,
          qty: 1
        });
      }
    },

    removeFromCart(id) {
      this.items = this.items.filter(item => item.id !== id);
    }
  }
});
