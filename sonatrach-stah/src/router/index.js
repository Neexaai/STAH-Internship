import { createRouter, createWebHistory } from 'vue-router'
import { useAppStore } from '@/stores/app'
import AppLayout from '@/components/layout/AppLayout.vue'

const routes = [
  {
    path: '/',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { guest: true }
  },
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/employee/DashboardView.vue'),
        meta: { role: 'employee' }
      },
      {
        path: 'trips',
        name: 'trips',
        component: () => import('@/views/employee/TripsView.vue'),
        meta: { role: 'employee' }
      },
      {
        path: 'trips/:id',
        name: 'trip-detail',
        component: () => import('@/views/employee/TripDetailView.vue'),
        meta: { role: 'employee' }
      },
      {
        path: 'registrations',
        name: 'registrations',
        component: () => import('@/views/employee/RegistrationsView.vue'),
        meta: { role: 'employee' }
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('@/views/employee/ProfileView.vue'),
        meta: { role: 'employee' }
      },
      {
        path: 'admin/dashboard',
        name: 'admin-dashboard',
        component: () => import('@/views/admin/DashboardView.vue'),
        meta: { role: 'admin' }
      },
      {
        path: 'admin/trips',
        name: 'admin-trips',
        component: () => import('@/views/admin/TripsManageView.vue'),
        meta: { role: 'admin' }
      },
      {
        path: 'admin/registrations',
        name: 'admin-registrations',
        component: () => import('@/views/admin/RegistrationsManageView.vue'),
        meta: { role: 'admin' }
      },
      {
        path: 'admin/draw',
        name: 'admin-draw',
        component: () => import('@/views/admin/DrawView.vue'),
        meta: { role: 'admin' }
      },
      {
        path: 'admin/winners',
        name: 'admin-winners',
        component: () => import('@/views/admin/WinnersView.vue'),
        meta: { role: 'admin' }
      },
      {
        path: 'admin/logs',
        name: 'admin-logs',
        component: () => import('@/views/admin/LogsView.vue'),
        meta: { role: 'admin' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const store = useAppStore()
  
  if (!store.isLoggedIn) {
    if (to.meta.guest || to.path === '/') {
      next()
    } else {
      next('/')
    }
  } else {
    if (to.meta.guest && to.path === '/') {
      next(store.role === 'admin' ? '/admin/dashboard' : '/dashboard')
    }
    else if (store.role === 'admin' && to.meta.role === 'employee') {
      next('/admin/dashboard')
    } else if (store.role === 'employee' && to.meta.role === 'admin') {
      next('/dashboard')
    } else {
      next()
    }
  }
})

export default router