import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import ProjectsPage from "../views/ProjectsPage.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/projects", name: "Projects", component: ProjectsPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;