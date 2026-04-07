<script setup lang="ts">
useRevealAnimation()

const services = [
  {
    number: '01',
    title: 'Projeto de Interiores',
    description: 'Serviço completo para uma transformação profunda do espaço. Realizamos um estudo detalhado e desenvolvemos um plano personalizado para cada ambiente.',
    includes: [
      'Elaboração de plantas e perspectivas',
      'Maquetes 3D fotorrealistas',
      'Detalhamento de marcenaria e paginação de piso',
      'Especificação de materiais, acabamentos e iluminação',
      'Memorial de mobiliário completo',
    ],
    forWho: 'Clientes que buscam reformar um ambiente ou planejar um espaço do zero, residencial ou comercial.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&auto=format&fit=crop',
  },
  {
    number: '02',
    title: 'Consultoria de Interiores',
    description: 'Indicado para quem necessita de orientação pontual sem a necessidade de um projeto completo. Uma consultoria objetiva e eficiente.',
    includes: [
      'Sugestão de estilo e layout',
      'Paleta de cores e texturas',
      'Iluminação e revestimentos',
      'Seleção de mobiliário',
      'Otimização de um ou mais ambientes',
    ],
    forWho: 'Clientes que desejam reformular a decoração de forma mais rápida e econômica, com orientação profissional.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80&auto=format&fit=crop',
  },
  {
    number: '03',
    title: 'Gerenciamento de Obra',
    description: 'A designer acompanha e coordena a execução do projeto, atuando como elo entre o cliente, os fornecedores e os prestadores de serviço.',
    includes: [
      'Gestão de orçamentos e cronogramas',
      'Coordenação de compras e fornecedores',
      'Acompanhamento de obra in loco',
      'Garantia de execução conforme o projeto',
      'Relatórios de andamento periódicos',
    ],
    forWho: 'Clientes que desejam garantir que a execução do projeto ocorra sem desvios, com o profissional cuidando de todos os detalhes.',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&q=80&auto=format&fit=crop',
  },
]

const activeIndex = ref(0)
const activeService = computed(() => services[activeIndex.value]!)
</script>

<template>
  <section id="servicos" class="section-padding bg-espresso overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-12">

      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
        <div>
          <div class="flex items-center gap-4 mb-6 reveal">
            <span class="divider-gold" />
            <span class="font-body text-[0.65rem] tracking-widest3 uppercase text-sand/60">O que oferecemos</span>
          </div>
          <h2
            class="font-display text-ivory leading-tight reveal"
            style="font-size: clamp(2.4rem, 5vw, 3.8rem); font-weight: 300;"
          >
            Serviços <em class="not-italic font-semibold">especializados</em>
          </h2>
        </div>
        <p class="font-body text-sand/60 text-[0.9rem] leading-relaxed max-w-sm reveal">
          Cada serviço é adaptado à realidade e ao objetivo do cliente, com acompanhamento próximo em todas as etapas.
        </p>
      </div>

      <!-- Tabs -->
      <div class="flex gap-0 border-b border-ivory/10 mb-12 reveal overflow-x-auto">
        <button
          v-for="(service, i) in services"
          :key="service.number"
          class="font-body text-[0.65rem] tracking-widest uppercase py-3 px-6 transition-all duration-300 whitespace-nowrap border-b-2 -mb-px"
          :class="activeIndex === i
            ? 'text-gold border-gold'
            : 'text-sand/40 border-transparent hover:text-sand/70'"
          @click="activeIndex = i"
        >
          {{ service.number }} · {{ service.title }}
        </button>
      </div>

      <!-- Service Panel -->
      <Transition name="fade-service" mode="out-in">
        <div :key="activeIndex" class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <!-- Content -->
          <div class="order-2 lg:order-1">
            <div class="font-display text-gold/30 text-8xl leading-none font-light mb-4">
              {{ activeService.number }}
            </div>
            <h3 class="font-display text-ivory text-3xl lg:text-4xl font-light mb-5 leading-tight">
              {{ activeService.title }}
            </h3>
            <p class="font-body text-sand/70 leading-relaxed mb-8 text-[0.9rem]">
              {{ activeService.description }}
            </p>

            <!-- Includes list -->
            <div class="mb-8">
              <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-gold/60 mb-4">O que inclui</div>
              <ul class="space-y-2.5">
                <li
                  v-for="item in activeService.includes"
                  :key="item"
                  class="flex items-start gap-3 font-body text-sand/70 text-[0.88rem]"
                >
                  <span class="text-gold mt-0.5 text-xs flex-shrink-0">◈</span>
                  {{ item }}
                </li>
              </ul>
            </div>

            <!-- For who -->
            <div class="border-l-2 border-gold/40 pl-5">
              <div class="font-body text-[0.6rem] tracking-widest3 uppercase text-gold/60 mb-2">Para quem</div>
              <p class="font-body text-sand/60 text-[0.85rem] leading-relaxed">
                {{ activeService.forWho }}
              </p>
            </div>
          </div>

          <!-- Image -->
          <div class="order-1 lg:order-2 img-hover aspect-[4/3] lg:aspect-[3/4] overflow-hidden">
            <img
              :src="activeService.image"
              :alt="activeService.title"
              class="w-full h-full object-cover opacity-80"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.fade-service-enter-active,
.fade-service-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-service-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.fade-service-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
