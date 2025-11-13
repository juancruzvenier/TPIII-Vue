const { createApp } = Vue;

const app = createApp({
  data(){
    return {
      vistaActiva: 'inicio',
      reserva: null,
      platos: [
        { id:1, nombre:'Pasta al Pomodoro', descripcion:'Deliciosa pasta con salsa de tomate fresco, albahaca y parmesano', precio:16000, imagen:'./img/pasta.png', favorito:false },
        { id:2, nombre:'Salmón a la Parrilla', descripcion:'Filete de salmón fresco con vegetales asados y limón', precio:20000, imagen:'./img/salmon.png', favorito:false },
        { id:3, nombre:'Hamburguesa Gourmet', descripcion:'Hamburguesa artesanal con cebolla caramelizada, queso y vegetales frescos', precio:13000, imagen:'./img/burger.jpg', favorito:false },
        { id:4, nombre:'Postre de Chocolate', descripcion:'Exquisito postre de chocolate con canela', precio:8000, imagen:'./img/postre.jpg', favorito:false },
        { id:5, nombre:'Empanadas de Carne', descripcion:'Empanadas horneadas rellenas de carne, cebolla y especias', precio:9000, imagen:'./img/empanadas.jpg', favorito:false },
        { id:6, nombre:'Asado', descripcion:'Variedad de cortes a la parrilla acompañados con ensalada y chimichurri', precio:32000, imagen:'./img/asado.jpg', favorito:false },
        { id:7, nombre:'Milanesa con Puré', descripcion:'Milanesa de ternera crocante servida con puré casero', precio:15000, imagen:'./img/milanesa.jpg', favorito:false },
        { id:8, nombre:'Locro', descripcion:'Guiso tradicional con maíz, porotos, carne y calabaza', precio:14000, imagen:'./img/locro.png', favorito:false }
      
      ]
    };
  },
  methods: {
    mostrarVista(v){ this.vistaActiva = v; window.scrollTo({ top: 0, behavior: 'smooth' }); },
    toggleFavorito(plato){
      const p = this.platos.find(x => x.id === plato.id);
      if(p) p.favorito = !p.favorito;
    },
    procesarReserva(res){
      console.log('Reserva recibida:', res);
      alert(`Reserva confirmada para ${res.nombre} — ${res.personas} personas.`);
    }
  }
});

// registrar componentes
app.component('mi-header', MiHeader);
app.component('mi-footer', MiFooter);
app.component('vista-inicio', VistaInicio);
app.component('vista-menu', VistaMenu);
app.component('vista-reservar', VistaReservar);
app.component('vista-contacto', VistaContacto);
app.component('plato-card', PlatoCard);

// montar la app
app.mount('#app');
