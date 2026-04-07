<script setup lang="ts">
useRevealAnimation()

function scrollToContact() {
  if (import.meta.client) {
    document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })
  }
}

const projects = [
  { // projects[0] is accessed via computed
    title: 'Apartamento Contemporâneo',
    location: 'São Paulo, SP',
    category: 'Residencial',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop',
    size: 'large',
  },
  {
    title: 'Escritório Corporativo',
    location: 'São Paulo, SP',
    category: 'Comercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Sala de Estar Minimalista',
    location: 'Campinas, SP',
    category: 'Residencial',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80&auto=format&fit=crop',
    size: 'small',
  },
  {
    title: 'Suite Master Luxury',
    location: 'Alphaville, SP',
    category: 'Residencial',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=80&auto=format&fit=crop',
    size: 'medium',
  },
  {
    title: 'Cozinha Integrada',
    location: 'São Paulo, SP',
    category: 'Residencial',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80&auto=format&fit=crop',
    size: 'medium',
  },
] as const

const featuredProject = computed(() => projects[0]!)
</script>

<template>
  <section id="portfolio" class="section-padding bg-ivory overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">

      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
        <div>
          <div class="flex items-center gap-4 mb-6 reveal">
            <span class="divider-gold" />
            <span class="font-body text-[0.65rem] tracking-widest3 uppercase text-taupe">Projetos realizados</span>
          </div>
          <h2
            class="font-display text-espresso leading-tight reveal"
            style="font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;"
          >
            Nosso <em class="not-italic font-semibold">portfólio</em>
          </h2>
        </div>
        <a
          href="#contato"
          class="btn-primary self-start reveal"
          @click.prevent="scrollToContact()"
        >
          Ver todos os projetos
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

      <!-- Masonry-style grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <!-- Large featured item -->
        <div class="lg:col-span-2 lg:row-span-2 img-hover group relative overflow-hidden reveal">
          <div class="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px]">
            <img
              :src="featuredProject.image"
              :alt="featuredProject.title"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div class="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
            <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-gold mb-1">{{ featuredProject.category }}</div>
            <div class="font-display text-ivory text-2xl font-light">{{ featuredProject.title }}</div>
            <div class="font-body text-sand/70 text-xs mt-1">{{ featuredProject.location }}</div>
          </div>
        </div>

        <!-- Smaller items -->
        <div
          v-for="(project, i) in projects.slice(1)"
          :key="project.title"
          class="img-hover group relative overflow-hidden reveal"
          :style="`transition-delay: ${(i + 1) * 100}ms`"
        >
          <div class="aspect-[4/3]">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div class="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
            <div class="font-body text-[0.55rem] tracking-widest3 uppercase text-gold mb-1">{{ project.category }}</div>
            <div class="font-display text-ivory text-lg font-light">{{ project.title }}</div>
            <div class="font-body text-sand/70 text-xs mt-0.5">{{ project.location }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
