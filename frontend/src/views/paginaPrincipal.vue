<script setup>
import { ref } from 'vue';

const metrics = ref([
  { 
    id: 1, 
    title: 'Ingresos Totales', 
    value: '$45,231.89', 
    trend: '+20.1%', 
    trendType: 'up',
    iconPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' 
  },
  { 
    id: 2, 
    title: 'Usuarios Activos', 
    value: '2,300', 
    trend: '+15.3%', 
    trendType: 'up',
    iconPath: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' 
  },
  { 
    id: 3, 
    title: 'Tasa de Rebote', 
    value: '42.5%', 
    trend: '-5.4%', 
    trendType: 'down',
    iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' 
  },
  { 
    id: 4, 
    title: 'Tiempo del Servidor', 
    value: '99.9%', 
    trend: '+0.1%', 
    trendType: 'up',
    iconPath: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01' 
  },
]);

const recentTransactions = ref([
  { id: 'TRX-9801', client: 'Empresa Alpha S.A.', date: '2023-10-24', amount: '$1,200.00', status: 'Completado' },
  { id: 'TRX-9802', client: 'Consultora Beta', date: '2023-10-24', amount: '$850.00', status: 'Pendiente' },
  { id: 'TRX-9803', client: 'Gamma Services', date: '2023-10-23', amount: '$3,400.00', status: 'Completado' },
  { id: 'TRX-9804', client: 'Delta Group', date: '2023-10-22', amount: '$120.50', status: 'Cancelado' },
  { id: 'TRX-9805', client: 'Epsilon Tech', date: '2023-10-21', amount: '$2,100.00', status: 'Completado' },
]);

const getStatusColor = (status) => {
  switch(status) {
    case 'Completado': return 'bg-green-100 text-green-800';
    case 'Pendiente': return 'bg-yellow-100 text-yellow-800';
    case 'Cancelado': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex font-sans text-gray-900">
    
    <aside class="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
      <div class="h-16 flex items-center px-6 border-b border-gray-200">
        <span class="text-xl font-bold text-indigo-600 tracking-tight">NEXUS PANEL</span>
      </div>
      <nav class="flex-1 px-4 py-6 space-y-1">
        <a href="#" class="flex items-center px-4 py-3 text-sm font-medium bg-indigo-50 text-indigo-700 rounded-lg">
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
          Dashboard
        </a>
        <a href="#" class="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          Analíticas
        </a>
        <a href="#" class="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          Clientes
        </a>
      </nav>
      <div class="p-4 border-t border-gray-200">
        <button class="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          Cerrar Sesión
        </button>
      </div>
    </aside>

    <main class="flex-1 flex flex-col">
      
      <header class="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">
        <h1 class="text-xl font-semibold text-gray-800">Resumen General</h1>
        <div class="flex items-center space-x-4">
          <div class="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
            AD
          </div>
          <span class="text-sm font-medium text-gray-600">Admin User</span>
        </div>
      </header>

      <div class="p-8 overflow-y-auto">
        
        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div v-for="item in metrics" :key="item.id" class="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center justify-between mb-4">
              <div class="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.iconPath"></path>
                </svg>
              </div>
              <span 
                class="text-xs font-bold px-2 py-1 rounded-full"
                :class="item.trendType === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'"
              >
                {{ item.trend }}
              </span>
            </div>
            <h3 class="text-gray-500 text-sm font-medium mb-1">{{ item.title }}</h3>
            <p class="text-2xl font-bold text-gray-900">{{ item.value }}</p>
          </div>
        </section>

        <section class="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div class="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h2 class="text-lg font-semibold text-gray-800">Transacciones Recientes</h2>
            <button class="text-sm text-indigo-600 font-medium hover:text-indigo-800">Ver todas</button>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm text-gray-600">
              <thead class="bg-gray-50 text-gray-500 font-medium">
                <tr>
                  <th class="px-6 py-3">ID Orden</th>
                  <th class="px-6 py-3">Cliente</th>
                  <th class="px-6 py-3">Fecha</th>
                  <th class="px-6 py-3">Monto</th>
                  <th class="px-6 py-3">Estado</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr v-for="order in recentTransactions" :key="order.id" class="hover:bg-gray-50 transition-colors">
                  <td class="px-6 py-4 font-medium text-gray-900">{{ order.id }}</td>
                  <td class="px-6 py-4">{{ order.client }}</td>
                  <td class="px-6 py-4">{{ order.date }}</td>
                  <td class="px-6 py-4 font-medium">{{ order.amount }}</td>
                  <td class="px-6 py-4">
                    <span class="px-3 py-1 rounded-full text-xs font-semibold" :class="getStatusColor(order.status)">
                      {{ order.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </main>
  </div>
</template>