<script setup lang="ts">
const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
]

onMounted(() => {
  const handler = () => { isScrolled.value = window.scrollY > 60 }
  window.addEventListener('scroll', handler, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', handler))
})

function scrollTo(href: string) {
  isMenuOpen.value = false
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="isScrolled
      ? 'bg-ivory/95 backdrop-blur-md shadow-sm py-3'
      : 'bg-transparent py-6'"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
      <!-- Logo -->
      <a
        href="#inicio"
        class="relative h-9 flex items-center"
        @click.prevent="scrollTo('#inicio')"
      >
        <!-- Preta: visível no topo (fundo escuro/hero) -->
        <img
          src="/logo-mark.png"
          alt="Pair Interior Design"
          class="h-9 w-auto absolute inset-0 transition-opacity duration-500"
          :class="isScrolled ? 'opacity-0' : 'opacity-100'"
        />
        <!-- Branca: visível após scroll (fundo ivory) -->
        <img
          src="/logo-mark2.png"
          alt="Pair Interior Design"
          class="h-9 w-auto transition-opacity duration-500"
          :class="isScrolled ? 'opacity-100' : 'opacity-0'"
        />
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-10">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="font-body text-[0.7rem] tracking-widest uppercase transition-colors duration-300 hover:text-gold relative group"
          :class="isScrolled ? 'text-bark' : 'text-ivory/80'"
          @click.prevent="scrollTo(link.href)"
        >
          {{ link.label }}
          <span class="absolute -bottom-0.5 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
        </a>
        <a
          href="#contato"
          class="btn-primary text-[0.65rem] py-2.5 px-5"
          :class="isScrolled ? '' : 'border-ivory/50 bg-ivory/10 !text-ivory hover:!bg-ivory hover:!text-espresso'"
          @click.prevent="scrollTo('#contato')"
        >Agendar Consulta</a>
      </nav>

      <!-- Mobile Burger -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-2"
        :class="isScrolled ? 'text-espresso' : 'text-ivory'"
        @click="isMenuOpen = !isMenuOpen"
        aria-label="Menu"
      >
        <span
          class="block w-6 h-px bg-current transition-all duration-300 origin-center"
          :class="isMenuOpen ? 'rotate-45 translate-y-2' : ''"
        />
        <span
          class="block w-4 h-px bg-current transition-all duration-300 ml-auto"
          :class="isMenuOpen ? 'opacity-0' : ''"
        />
        <span
          class="block w-6 h-px bg-current transition-all duration-300 origin-center"
          :class="isMenuOpen ? '-rotate-45 -translate-y-2' : ''"
        />
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-400 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMenuOpen"
        class="md:hidden bg-ivory/98 backdrop-blur-md border-t border-cream px-6 pb-8 pt-6"
      >
        <nav class="flex flex-col gap-5">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="font-body text-[0.75rem] tracking-widest uppercase text-bark hover:text-gold transition-colors duration-200"
            @click.prevent="scrollTo(link.href)"
          >{{ link.label }}</a>
          <a
            href="#contato"
            class="btn-primary text-center mt-2"
            @click.prevent="scrollTo('#contato')"
          >Agendar Consulta</a>
        </nav>
      </div>
    </Transition>
  </header>
</template>
