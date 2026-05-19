import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import ProjectsPage from "../views/ProjectsPage.vue";
import AboutPage from "../views/AboutPage.vue";
import ContactPage from "../views/ContactPage.vue";

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: "/projects", name: "Projects", component: ProjectsPage },
  { path: "/about", name: "About", component: AboutPage },  
  { path: "/contact", name: "Contact", component: ContactPage },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
