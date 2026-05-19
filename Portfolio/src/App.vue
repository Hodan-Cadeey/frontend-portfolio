<template>
  <div>
    <header class="navbar">
      <div class="navbar-left">
      
          <img class="logo" src="@/assets/logoHodan.png" alt="Mijn Portfolio">

      </div>

      <div class="title-container">
        <h1 class="site-title">Mijn Portfolio</h1>
      </div>

      <nav class="navbar-right">
        <router-link to="/">Home</router-link>
        <router-link to="/projects">Projecten</router-link>
        <router-link to="/about">About Me</router-link>
        <router-link to="/contact">Contact</router-link>
      </nav>
    </header>

    <main class="content">
      <router-view />
    </main>

    <footer class="site-footer">
      <div class="footer-content">
        <p>© 2026 Mijn Portfolio • Gemaakt Hodan</p>
        <div class="social-links">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">
            <i class="fab fa-facebook"></i>
          </a>
          <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" title="TikTok">
            <i class="fab fa-tiktok"></i>
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="https://www.snapchat.com" target="_blank" rel="noopener noreferrer" title="Snapchat">
            <i class="fab fa-snapchat"></i>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
};
</script>