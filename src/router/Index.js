import { createWebHistory, createRouter } from 'vue-router'
import Admin from "@/templates/Admin.vue"
import CategoryIndex from "@/pages/Admin/Category/CategoryIndex.vue"
import CategoryCreate from '@/pages/Admin/Category/CategoryCreate.vue'
import CategoryEdit from '@/pages/Admin/Category/CategoryEdit.vue'
import FieldIndex from '@/pages/Admin/Field/FieldIndex.vue'
import FieldCreate from '@/pages/Admin/Field/FieldCreate.vue'
import FieldEdit from '@/pages/Admin/Field/FieldEdit.vue'
import RoomIndex from '@/pages/Admin/Room/RoomIndex.vue'
import RoomCreate from '@/pages/Admin/Room/RoomCreate.vue'
import RoomEdit from '@/pages/Admin/Room/RoomEdit.vue'
import UserIndex from '@/pages/Admin/User/UserIndex.vue'
import DayIndex from '@/pages/Admin/Day/DayIndex.vue'
import ScheduleIndex from '@/pages/Admin/Schedule/ScheduleIndex.vue'
import DayCreate from '@/pages/Admin/Day/DayCreate.vue'
import Auth from '@/templates/Auth.vue'
import Login from '@/pages/Auth/Login.vue'
import Register from '@/pages/Auth/Register.vue'
import User from '@/templates/User.vue'
import FieldList from '@/pages/User/FieldList.vue'
import FieldDetail from '@/pages/User/FieldDetail.vue'
import Cart from '@/pages/User/Cart.vue'
import Checkout from '@/pages/User/Checkout.vue'
import Dashboard from '@/pages/User/Dashboard.vue'
import GalleryIndex from '@/pages/Admin/Gallery/GalleryIndex.vue'
import GalleryCreate from '@/pages/Admin/Gallery/GalleryCreate.vue'
import GalleryEdit from '@/pages/Admin/Gallery/GalleryEdit.vue'
import ScheduleEdit from '@/pages/Admin/Schedule/ScheduleEdit.vue'
import OrderIndex from '@/pages/Admin/Order/OrderIndex.vue'

const routes = [
  {
    path: "/admin",
    component: Admin,
    name: "admin", // Tanpa titik
    children: [
      // Category
      { path: "categories", component: CategoryIndex, name: "categories", meta: { requiresAuth: true, role: "Admin" } },
      { path: "categories/create", component: CategoryCreate, name: "categories.create", meta: { requiresAuth: true, role: "Admin" } },
      { path: "categories/edit/:id", component: CategoryEdit, name: "categories.edit", meta: { requiresAuth: true, role: "Admin" } },

      { path: "fields", component: FieldIndex, name: "fields",  meta: { requiresAuth: true, role: "Admin" } },
      { path: "fields/create", component: FieldCreate, name: "fields.create", meta: { requiresAuth: true, role: "Admin" } },
      { path: "fields/edit/:id", component: FieldEdit, name: "fields.edit", meta: { requiresAuth: true, role: "Admin" } },

      { path: "rooms", component: RoomIndex, name: "rooms", meta: { requiresAuth: true, role: "Admin" } },
      { path: "rooms/create", component: RoomCreate, name: "rooms.create", meta: { requiresAuth: true, role: "Admin" } },
      { path: "rooms/edit/:id", component: RoomEdit, name: "rooms.edit", meta: { requiresAuth: true, role: "Admin" } },
      { path: "orders", component: OrderIndex, name: "orders", meta: { requiresAuth: true, role: "Admin" } },
      



      { path: "users", component: UserIndex, name: "users", meta: { requiresAuth: true, role: "Admin" } },
      // { path: "categories/create", component: CategoryCreate, name: "categories.create", meta: { requiresAuth: true, role: "Admin" } },
      // { path: "categories/edit/:id", component: CategoryEdit, name: "categories.edit", meta: { requiresAuth: true, role: "Admin" } },

      { path: "days", component: DayIndex, name: "days", meta: { requiresAuth: true, role: "Admin" } },
      { path: "days/create", component: DayCreate, name: "days.create", meta: { requiresAuth: true, role: "Admin" } },
      // { path: "days/edit/:id", component: DayEdit, name: "days.edit", meta: { requiresAuth: true, role: "Admin" } },

      { path: "schedules", component: ScheduleIndex, name: "schedules", meta: { requiresAuth: true, role: "Admin" } },
      // { path: "categories/create", component: CategoryCreate, name: "categories.create", meta: { requiresAuth: true, role: "Admin" } },
      { path: "schedules/edit/:id", component: ScheduleEdit, name: "schedules.edit", meta: { requiresAuth: true, role: "Admin" } },
      // 

      { path: "galleries", component: GalleryIndex, name: "galleries", meta: { requiresAuth: true, role: "Admin" } },
      { path: "galleries/create", component: GalleryCreate, name: "galleries.create", meta: { requiresAuth: true, role: "Admin" } },
      { path: "galleries/edit/:id", component: GalleryEdit, name: "galleries.edit", meta: { requiresAuth: true, role: "Admin" } },
    ]
  },
  {
    path: "/auth",
    component: Auth,
    name: "auth", // Tanpa titik
    children: [
      { path: "login", component: Login, name: "login" },
      { path: "register", component: Register, name: "register" },
    ]
  },
  {
    path: "/user",
    component: User,
    name: "user", // Tanpa titik
    children: [
      { path: "/", component: Dashboard, name: "dashboard"},
      { path: "fieldlist", component: FieldList, name: "fieldlist", meta: { requiresAuth: true, role: "Customer" } },
      { path: "fielddetail/:slug", component: FieldDetail, name: "fielddetail", meta: { requiresAuth: true, role: "Customer" }}, 
      { path: "cart", component: Cart, name: "cart", meta: { requiresAuth: true, role: "Customer" }}, 
      { path: "checkout", component: Checkout, name: "checkout", meta: { requiresAuth: true, role: "Customer" }}      
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userData = sessionStorage.getItem("role");
  const token = sessionStorage.getItem("token");
  const user = userData ? userData : null

  if (to.meta.requiresAuth) {
    if (!user || token === null) {
      next({ name: "login" })
    } else if (to.meta.role && user !== to.meta.role) {
      alert("Kamu tidak memiliki akses ke halaman ini")
      router.push("/admin/categories")
    } else {
      next()
    }
  } else {
    next()
  }

})

export default router;