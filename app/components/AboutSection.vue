<script setup lang="ts">
useRevealAnimation()

function scrollToContact() {
  if (import.meta.client) {
    document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <section id="sobre" class="section-padding bg-warm overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        <!-- Image column -->
        <div class="relative reveal">
          <!-- Main image -->
          <div class="img-hover aspect-[3/4] overflow-hidden">
            <img
              src="/vanessa.png"
              alt="Vanessa Carvalho — Designer de Interiores"
              class="w-full h-full object-cover object-top"
            />
          </div>

          <!-- Floating accent card -->
          <div class="absolute -bottom-6 -right-4 lg:-right-10 bg-espresso text-ivory p-6 w-44">
            <div class="font-display text-4xl font-light">7+</div>
            <div class="font-body text-[0.6rem] tracking-widest uppercase text-sand mt-1 leading-relaxed">Anos de experiência</div>
          </div>

          <!-- Decorative gold line -->
          <div class="absolute -top-6 -left-6 w-24 h-24 border-t border-l border-gold/40" />
        </div>

        <!-- Text column -->
        <div class="lg:pt-8">
          <!-- Eyebrow -->
          <div class="flex items-center gap-4 mb-8 reveal">
            <span class="divider-gold" />
            <span class="font-body text-[0.65rem] tracking-widest3 uppercase text-taupe">Sobre a designer</span>
          </div>

          <!-- Title -->
          <h2
            class="font-display text-espresso leading-tight mb-6 reveal"
            style="font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;"
          >
            Criar espaços que<br />
            <em class="not-italic font-semibold">refletem você</em>
          </h2>

          <!-- Bio -->
          <div class="space-y-4 reveal">
            <p class="font-body text-bark/70 leading-relaxed text-[0.95rem]">
              Sou <strong class="text-espresso font-medium">Vanessa Carvalho</strong>, designer de interiores formada e com mais de 7 anos de atuação no mercado, especializada em ambientes residenciais e comerciais.
            </p>
            <p class="font-body text-bark/70 leading-relaxed text-[0.95rem]">
              Acredito que cada projeto é único — construído a partir de um olhar atento às necessidades, ao estilo de vida e à identidade de cada cliente. Meu trabalho é transformar espaços em experiências, unindo funcionalidade, conforto e beleza com precisão nos detalhes.
            </p>
          </div>

          <!-- Pillars -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-10 border-t border-cream reveal">
            <div v-for="pillar in [
              { icon: '◈', title: 'Projeto Personalizado', desc: 'Cada detalhe pensado para você' },
              { icon: '◇', title: 'Funcionalidade', desc: 'Estética e praticidade em equilíbrio' },
              { icon: '◉', title: 'Acompanhamento', desc: 'Do conceito à entrega final' },
            ]" :key="pillar.title">
              <div>
                <div class="text-gold text-lg mb-3">{{ pillar.icon }}</div>
                <div class="font-display text-espresso text-sm font-medium mb-1">{{ pillar.title }}</div>
                <div class="font-body text-bark/50 text-[0.75rem] leading-relaxed">{{ pillar.desc }}</div>
              </div>
            </div>
          </div>

          <!-- CTA -->
          <div class="mt-10 reveal">
            <a
              href="#contato"
              class="btn-primary"
              @click.prevent="scrollToContact"
            >
              Conversar sobre seu projeto
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
