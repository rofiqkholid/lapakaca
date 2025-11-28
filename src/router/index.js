import { createRouter, createWebHistory } from "vue-router";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import Home from "../pages/HomePage.vue";
import ProductDetail from "../pages/ProductDetail.vue";
import Cart from "../pages/CartPage.vue";
import Login from "../pages/LoginPage.vue";
import Register from "../pages/RegisterPage.vue";
import ProfileEdit from "../pages/ProfileEditPage.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: "/product/:id",
    name: "product-detail",
    component: ProductDetail,
    meta: { requiresAuth: true }
  },
  {
    path: "/cart",
    name: "cart",
    component: Cart,
    meta: { requiresAuth: true }
  },
  {
    path: "/profile",
    name: "profile",
    component: ProfileEdit,
    meta: { requiresAuth: true }
  },
  { path: "/login", name: "login", component: Login },
  { path: "/register", name: "register", component: Register },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

  if (requiresAuth) {
    const auth = getAuth();

    // Cek status login user
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User sudah login, boleh lanjut
        next();
      } else {
        next('/login');
      }
    });
  } else {
    next();
  }
});

export default router;
