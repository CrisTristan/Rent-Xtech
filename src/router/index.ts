import { createRouter, createWebHistory } from 'vue-router'
import catalogo from "../../views/catalogo.vue";
import productDetails from "../../views/productDetails.vue";
import cart from "../../views/cart.vue";

const routes = [
  { 
    path: '/catalogo',
    name: 'catalogo',
   component: catalogo
  },
  {
    path: '/catalogo/productID/:productId/productInfo/:productInfo/productImage/:productImage',
    name: 'productDetails',
    component: productDetails
  },
  {
    path: '/cart',
    name: 'cartDetails',
    component: cart,
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
