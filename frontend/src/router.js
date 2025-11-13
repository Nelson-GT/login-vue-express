import { createRouter, createWebHistory } from 'vue-router';

import InicioView from './views/iniciarSecion.vue';
import RegistroView from './views/registro.vue';
import PaginaPrincipal from './views/paginaPrincipal.vue';


const routes = [
  {
    path: '/', // La URL raíz
    name: 'Inicio',
    component: InicioView // El componente que se mostrará
  },
  {
    path: '/registro',
    name: 'Registro',
    component: RegistroView
  },
  {
    path: '/pagina',
    name: 'pagina',
    component: PaginaPrincipal 
  }
];


const router = createRouter({
  history: createWebHistory(),
  routes: routes
});

export default router;