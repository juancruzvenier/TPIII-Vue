// --- Componentes globales ---

const MiHeader = {
  props: ['activeView'],
  emits: ['navigate'],
  template: `
    <header class="site-header">
      <div class="brand">
        <img src="./img/logo.png" alt="logo" />
        <h1>La Bella Cucina</h1>
      </div>
      <nav class="main-nav">
        <button :class="{active: activeView==='inicio'}" @click="$emit('navigate','inicio')">Inicio</button>
        <button :class="{active: activeView==='menu'}" @click="$emit('navigate','menu')">Menú</button>
        <button :class="{active: activeView==='reservar'}" @click="$emit('navigate','reservar')">Reservar</button>
        <button :class="{active: activeView==='contacto'}" @click="$emit('navigate','contacto')">Contacto</button>
      </nav>
    </header>
  `
};

const MiFooter = {
  template: `<footer class="site-footer"><p>© 2025 La Bella Cucina. Todos los derechos reservados.</p></footer>`
};

const VistaInicio = {
  template: `
    <section class="hero">
      <div class="hero-overlay">
        <h2>Bienvenidos a La Bella Cucina</h2>
        <p>Disfrutá de una experiencia culinaria única con los mejores platos de cocina, preparados con ingredientes frescos y amor.</p>
        <button class="cta" @click="$root.mostrarVista('menu')">Ver Menú</button>
      </div>
    </section>
  `
};

const PlatoCard = {
  props: ['plato'],
  emits: ['fav'],
  template: `
    <article class="plato-card">
      <img :src="plato.imagen" :alt="plato.nombre" class="plato-img" />
      <div class="plato-body">
        <h3>{{ plato.nombre }}</h3>
        <p class="ingredientes">{{ plato.descripcion }}</p>
        <div class="plato-meta">
          <strong class="precio">{{ formatoPrecio(plato.precio) }}</strong>
          <button @click="$emit('fav', plato)" :class="['fav-btn', {fav: plato.favorito}]">♥</button>
        </div>
      </div>
    </article>
  `,
  methods: {
    formatoPrecio(p){ return `$${(p||0).toFixed(2)}` }
  }
};

const VistaMenu = {
  props: ['platos'],
  emits: ['agregar-favorito'],
  components: { PlatoCard },
  template: `
    <section class="menu-section">
      <h2>Nuestro Menú</h2>
      <p class="sub">Cada plato es preparado con ingredientes frescos y de la más alta calidad.</p>
      <div class="grid-platos">
        <plato-card
          v-for="p in platos"
          :key="p.id"
          :plato="p"
          @fav="$emit('agregar-favorito', $event)">
        </plato-card>
      </div>
    </section>
  `
};

const VistaReservar = {
  props: ['reserva'],
  emits: ['submit-reserva','update:reserva'],
  data(){ 
    return { local: this.reserva || { nombre:'', personas:2, fecha:'', telefono:'' }, enviado:false };
  },
  template: `
    <section class="reservar-section">
      <h2>Reservá tu mesa</h2>
      <form class="reserva-form" @submit.prevent="enviar">
        <label>Nombre<input v-model="local.nombre" required/></label>
        <label>Personas<input type="number" v-model.number="local.personas" min="1" required/></label>
        <label>Fecha y hora<input type="datetime-local" v-model="local.fecha" required/></label>
        <label>Teléfono<input v-model="local.telefono" required/></label>
        <div class="form-actions">
          <button class="btn-primario" type="submit">Confirmar reserva</button>
        </div>
        <p v-if="enviado" class="success">Reserva enviada. ¡Gracias!</p>
      </form>
    </section>
  `,
  methods:{
    enviar(){
      this.enviado = true;
      this.$emit('update:reserva', this.local);
      this.$emit('submit-reserva', this.local);
      setTimeout(()=> this.enviado=false, 3000);
    }
  }
};

const VistaContacto = {
  template: `
    <section class="menu-section">
      <h2>Contacto</h2>
      <p class="sub">Escribinos o vení a visitarnos</p>
      <div class="contact-cards">
        <div class="card"><strong>Dirección</strong><p>Av. Belgrano Sur 3200, Santiago del Estero</p></div>
        <div class="card"><strong>Teléfono</strong><p>+54 385 412 3456</p></div>
        <div class="card"><strong>Email</strong><p>contacto@labellacucina.com</p></div>
        <div class="card"><strong>Horario</strong><p>Mar - Dom 12:00 - 01:00</p></div>
      </div>
    </section>
  `
};

// exportar todo en un solo objeto global
window.__COMPONENTES__ = { MiHeader, MiFooter, VistaInicio, VistaMenu, VistaReservar, VistaContacto, PlatoCard };