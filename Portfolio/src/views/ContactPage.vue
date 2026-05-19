<template>
  <div class="contact-page">
    <h1>Contact</h1>
    <div class="contact-container">
      <!-- Rechts: contact info -->
      <div class="contact-info">
        <h2>Contact Info</h2>
        <p>Naam: Hodan</p>
        <p>Email: <a href="mailto:jouw@email.com">jouw@email.com</a></p>
        <p>Telefoon: +31 6 12345678</p>
        <p>
          Socials: 
          <a href="#" target="https://www.linkedin.com/login/">LinkedIn</a> | 
          <a href="#" target="https://github.com/Hodan-Cadeey">GitHub</a>
        </p>
      </div>

      <!-- Linksonder: contact form -->
      <div class="contact-form">
        <h2>Stuur een bericht</h2>
        <form @submit.prevent="submitForm">
          <input type="text" v-model="name" placeholder="Naam" required />
          <input type="email" v-model="email" placeholder="Email" required />
          <textarea v-model="message" placeholder="Bericht" required></textarea>
          <button type="submit">Verstuur</button>
        </form>
        <p v-if="submitted" class="success-msg">Bedankt! Je bericht is verzonden.</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ContactPage",
  data() {
    return {
      name: "",
      email: "",
      message: "",
      submitted: false,
    };
  },
  methods: {
    submitForm() {
      // Voor nu gewoon "simuleren" van verzenden
      console.log("Form submitted:", this.name, this.email, this.message);
      this.submitted = true;

      // Form reset na 2 seconden
      setTimeout(() => {
        this.name = "";
        this.email = "";
        this.message = "";
        this.submitted = false;
      }, 2000);
    },
  },
};
</script>