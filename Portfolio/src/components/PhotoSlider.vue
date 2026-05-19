<template>
  <div class="photo-slider">
    <div class="slider-container">
      <div
        class="slides"
        :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
      >
        <div
          v-for="(slide, index) in slides"
          :key="index"
          class="slide"
        >
          <img :src="slide.image" :alt="slide.title" />
          <div class="slide-overlay">
            <h2>{{ slide.title }}</h2>
            <p>{{ slide.description }}</p>
          </div>
        </div>
      </div>

      <!-- Navigation arrows -->
      <button class="nav-btn prev" @click="prevSlide">
        <i class="fas fa-chevron-left"></i>
      </button>
      <button class="nav-btn next" @click="nextSlide">
        <i class="fas fa-chevron-right"></i>
      </button>

      <!-- Dots indicator -->
      <div class="dots">
        <span
          v-for="(slide, index) in slides"
          :key="index"
          :class="['dot', { active: index === currentSlide }]"
          @click="goToSlide(index)"
        ></span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PhotoSlider',
  data() {
    return {
      currentSlide: 0,
      slides: [
        {
          image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&h=600&fit=crop',
          title: 'Welkom bij Mijn Portfolio',
          description: 'Ontdek mijn projecten en creatieve werk'
        },
        {
          image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&h=600&fit=crop',
          title: 'Web Development',
          description: 'Moderne websites en webapplicaties'
        },
        {
          image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=600&fit=crop',
          title: 'Design & Creativiteit',
          description: 'Unieke ontwerpen en visuele concepten'
        },
        {
          image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1200&h=600&fit=crop',
          title: 'Innovatie & Technologie',
          description: 'Nieuwe technologieën en oplossingen'
        }
      ],
      autoPlayInterval: null
    }
  },
  mounted() {
    this.startAutoPlay()
  },
  beforeUnmount() {
    this.stopAutoPlay()
  },
  methods: {
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length
    },
    prevSlide() {
      this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1
    },
    goToSlide(index) {
      this.currentSlide = index
    },
    startAutoPlay() {
      this.autoPlayInterval = setInterval(() => {
        this.nextSlide()
      }, 5000) // Change slide every 5 seconds
    },
    stopAutoPlay() {
      if (this.autoPlayInterval) {
        clearInterval(this.autoPlayInterval)
        this.autoPlayInterval = null
      }
    }
  }
}
</script>