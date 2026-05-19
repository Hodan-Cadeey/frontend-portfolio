<template>
  <div class="home-page">
    <!-- Hero Section with Photo Slider -->
    <section class="hero-section">
      <PhotoSlider />
    </section>

    <!-- Welcome Section -->
    <section class="welcome-section">
      <div class="container">
        <h2>Welkom op Mijn Portfolio</h2>
        <p class="intro-text">
        Hallo! Mijn naam is Hodan en ik ben een Software Developer student aan het Summa College Eindhoven. 
        Ik ben vooral geïnteresseerd in frontend development en werk graag met Vue.js, JavaScript en moderne webtechnologieën.
        Op deze portfolio website laat ik mijn projecten, vaardigheden en ontwikkeling als developer zien.
        </p>
        <div class="cta-buttons">
          <router-link to="/projects" class="btn btn-primary">
            <i class="fas fa-briefcase"></i> Bekijk Projecten
          </router-link>
          <router-link to="/about" class="btn btn-secondary">
            <i class="fas fa-user"></i> Over Mij
          </router-link>
        </div>
      </div>
    </section>

    <!-- Featured Projects Preview -->
    <section class="featured-section">
      <div class="container">
        <h2>Uitgelichte Projecten</h2>
        <div class="projects-grid">
          <div class="project-card">
            <div class="project-image">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
                alt="Project 1" />
            </div>
            <div class="project-content">
              <h3>Web Applicatie</h3>
              <p>Een moderne webapplicatie gebouwd met Vue.js en moderne technologieën.</p>
              <router-link to="/projects" class="project-link">Bekijk meer <i
                  class="fas fa-arrow-right"></i></router-link>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=250&fit=crop"
                alt="Project 2" />
            </div>
            <div class="project-content">
              <h3>UI/UX Design</h3>
              <p>Creatieve ontwerpen die gebruikerservaring centraal stellen.</p>
              <router-link to="/projects" class="project-link">Bekijk meer <i
                  class="fas fa-arrow-right"></i></router-link>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <img src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=400&h=250&fit=crop"
                alt="Project 3" />
            </div>
            <div class="project-content">
              <h3>Innovatieve Oplossingen</h3>
              <p>Unieke oplossingen voor complexe problemen met behulp van nieuwe technologieën.</p>
              <router-link to="/projects" class="project-link">Bekijk meer <i
                  class="fas fa-arrow-right"></i></router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills Section -->
    <section class="skills-section">
      <div class="container">
        <h2>Mijn Vaardigheden</h2>
        <div class="skills-grid">
          <!-- VUE.js -->
          <div class="skill-item">
            <i class="fab fa-vuejs"></i>
            <h3>Vue.js</h3>
            <p>Moderne frontend frameworks</p>
          </div>
          <!-- C# -->
          <div class="skill-item">
            <i class="fas fa-code"></i>
            <h3>C#</h3>
            <p>Desktop applicaties en backend ontwikkeling</p>
          </div>
          <!-- WPF -->
          <div class="skill-item">
            <i class="fas fa-desktop"></i>
            <h3>WPF</h3>
            <p>Windows desktop apps met MVVM</p>
          </div>
          <!-- Laravel / PHP -->
          <div class="skill-item">
            <i class="fab fa-php"></i>
            <h3>Laravel / PHP</h3>
            <p>Backend development & webapplicaties</p>
          </div>
          <!-- MySQL -->
          <div class="skill-item">
            <i class="fas fa-database"></i>
            <h3>MySQL</h3>
            <p>Relational database management</p>
          </div>
          <!-- JS -->
          <div class="skill-item">
            <i class="fab fa-js"></i>
            <h3>JavaScript</h3>
            <p>Interactieve webontwikkeling</p>
          </div>
          <!-- CSS -->
          <div class="skill-item">
            <i class="fab fa-css3-alt"></i>
            <h3>CSS3</h3>
            <p>Moderne styling technieken</p>
          </div>
          <!-- HTML5 -->
          <div class="skill-item">
            <i class="fab fa-html5"></i>
            <h3>HTML5</h3>
            <p>Semantische webstructuren</p>
          </div>
          <!-- UJ/UX -->
          <div class="skill-item">
            <i class="fas fa-palette"></i>
            <h3>UI/UX Design</h3>
            <p>Gebruikersgerichte ontwerpen</p>
          </div>
          <!-- ASP.NET -->
          <div class="skill-item">
            <i class="fas fa-code"></i>
            <h3>ASP.NET</h3>
            <p>Volledige weboplossingen met C#</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import PhotoSlider from "../components/PhotoSlider.vue";

export default {
  name: "Home",
  components: {
    PhotoSlider,
  },
};
</script>


