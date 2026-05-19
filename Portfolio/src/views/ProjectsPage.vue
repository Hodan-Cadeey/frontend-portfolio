<template>
  <div class="projects-page">
    <h1>Projecten</h1>
    <div class="project-list">
      <div class="project-card" v-for="project in projects" :key="project.id">
        <img :src="project.image" :alt="project.title" class="project-image" />
        <h3>{{ project.title }}</h3>
        <p class="project-description" v-html="formatDescription(project.description)"></p>
        <a :href="project.link" target="_blank">Bekijk project</a>
      </div>
    </div>
  </div>
</template>

<script>
import fluitendeFietser from "@/assets/fluitende-fietser.png";
import stemwijzer from "@/assets/stemwijzer.png";
import judo from "@/assets/judo.png";
import summaMove from "@/assets/summaMove.png";

export default {
  name: "ProjectsPage",
  methods: {
    formatDescription(text) {
      if (!text) return "";
      return text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    },
  },
  data() {
    return {
      projects: [
        {
          id: 1,
          title: "Project 1 Fluitende Fietser",
          description: "Mijn eerste project was een webshop voor **Fluitende Fietser**. <br> Tijdens dit project heb ik geleerd hoe je samenwerkt in een team en hoe je samen aan één website werkt. Ik heb gewerkt met HTML, CSS en JavaScript om een nette en gebruiksvriendelijke webshop te bouwen. <br> Tijdens het project heb ik geleerd hoe je een website structureert, pagina’s opmaakt en interactieve functies toevoegt met JavaScript. Dit project heeft mij geholpen om beter te worden in frontend development en samenwerken aan echte opdrachten.",
          image: fluitendeFietser,
        },
        {
          id: 2,
          title: "Project 2 Stemwijzer",
          description: "Mijn tweede project was een stemwijzer website. <br> Tijdens dit project heb ik geleerd hoe je gebruikers vragen laat beantwoorden en daarna een resultaat toont dat bij hun antwoorden past. <br> Ik heb gewerkt met HTML, CSS en JavaScript om de website te bouwen. <br> Ook heb ik geleerd hoe je logica gebruikt in JavaScript om antwoorden te verwerken en resultaten te berekenen. <br> Tijdens dit project heb ik verder gewerkt aan mijn programmeervaardigheden en geleerd hoe belangrijk een duidelijke en gebruiksvriendelijke website is voor de gebruiker.",
          image: stemwijzer,
        },
        {
          id: 3,
          title: "Project 3 Judo Toernooi",
          description: "Mijn derde project was een website voor een judo toernooi. <br>Tijdens dit project werkten we in een Agile team. <br> Hierdoor heb ik geleerd hoe je goed samenwerkt, taken verdeelt en regelmatig overlegt met het team. Ook hadden we contact met de klant om beter te begrijpen wat de wensen en problemen waren. Daarna zochten we samen naar goede oplossingen die pasten bij de behoeften van de klant. <br> Tijdens dit project heb ik niet alleen mijn technische vaardigheden verbeterd, maar ook geleerd hoe belangrijk communicatie, samenwerken en plannen zijn binnen een echt project.",
          image: judo,
        },
        {
          id: 4,
          title: "Project 4 Summa Move",
          description: "Bij het project **Summa Move** werken we aan een oplossing om leerlingen meer te motiveren om te bewegen, vooral met laagdrempelige activiteiten die voor iedereen toegankelijk zijn. <br> Samen met mijn team ontwikkelen we een app waarin leerlingen challenges kunnen doen om actief bezig te blijven. <br> Voor het behalen van challenges krijgen gebruikers beloningen en punten. Deze punten kunnen daarna ingewisseld worden in een shop binnen de applicatie. <br> Tijdens dit project leer ik hoe je samenwerkt aan een grotere applicatie, hoe je nadenkt over de wensen van gebruikers en hoe je een motiverende gebruikerservaring maakt. Ook doe ik ervaring op met het ontwikkelen van functionaliteiten en het werken in een Agile team. Op dit moment zijn we nog bezig met de ontwikkeling van de app en we hopen het project in juli af te ronden.",
          image: summaMove,
        },
      ],
    };
  },
};
</script>
