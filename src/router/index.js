import { createRouter, createWebHistory } from "vue-router";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import Home from "../pages/HomePage.vue";
import ProductDetail from "../pages/ProductDetail.vue";
import Cart from "../pages/CartPage.vue";
import Login from "../pages/LoginPage.vue";
import Register from "../pages/RegisterPage.vue";
import ProfileEdit from "../pages/ProfileEditPage.vue";
import AdminDashboard from "../pages/AdminDashboard.vue";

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
  {
    path: "/admin/dashboard",
    name: "admin-dashboard",
    component: AdminDashboard,
    meta: { requiresAuth: true, requiresAdmin: true }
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
  const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin);

  if (requiresAuth) {
    const auth = getAuth();

    // Cek status login user
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User sudah login - check role
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            const isAdmin = userData.role === 1;

            if (requiresAdmin) {
              // Admin route - only allow if user is admin
              if (isAdmin) {
                next();
              } else {
                // Not admin, redirect to homepage
                next('/');
              }
            } else {
              // Customer route - only allow if user is NOT admin
              if (isAdmin) {
                // Admin trying to access customer page, redirect to dashboard
                next('/admin/dashboard');
              } else {
                // Regular customer, allow access
                next();
              }
            }
          } else {
            // User data not found, redirect to homepage
            next('/');
          }
        } catch (error) {
          console.error("Error checking user role:", error);
          next('/');
        }
      } else {
        next('/login');
      }
    });
  } else {
    next();
  }
});

export default router;
