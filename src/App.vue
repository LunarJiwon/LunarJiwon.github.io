<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import StorySection from './components/StorySection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import AwardsSection from './components/AwardsSection.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <NavBar />
  <HeroSection />
  <main id="main">
    <StorySection />
    <ProjectsSection />
    <TimelineSection />
    <AwardsSection />
  </main>
  <ContactSection />
</template>
