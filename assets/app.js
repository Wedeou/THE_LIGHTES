/* global Vue */
const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const view = ref('home');
    const menuTab = ref('breakfast');

    const go = (v) => {
      view.value = v;
    };

    const menu = ref([
      // Menus Midi
      {
        id: 1,
        section: 'midi',
        category: 'Menu Méditerranéen',
        items: [
          {
            name: 'Salade grecque',
            description: 'Concombres, tomates, olives, feta',
            type: 'Entrée',
          },
          {
            name: 'Paella aux fruits de mer',
            description: 'Riz safrané, fruits de mer variés',
            type: 'Plat',
          },
          { name: 'Légumes grillés', description: "À l'huile d'olive", type: 'Accompagnement' },
          { name: 'Yaourt au miel', description: 'Et aux noix', type: 'Dessert' },
        ],
        image: 'assets/pictures/rest02.jpg',
        price: '25€',
      },
      {
        id: 2,
        section: 'midi',
        category: 'Menu Asiatique',
        items: [
          { name: 'Nems aux légumes', description: 'Avec sauce aigre-douce', type: 'Entrée' },
          { name: 'Poulet teriyaki', description: 'Sur lit de riz basmati', type: 'Plat' },
          { name: 'Légumes sautés', description: 'Au wok', type: 'Accompagnement' },
          { name: 'Perles de tapioca', description: 'Au lait de coco', type: 'Dessert' },
        ],
        image: 'assets/pictures/insh.jpg',
        price: '23€',
      },
      {
        id: 3,
        section: 'midi',
        category: 'Menu Indien',
        items: [
          { name: 'Samossas végétariens', description: 'Aux légumes épicés', type: 'Entrée' },
          { name: 'Curry de poulet', description: 'Avec naan', type: 'Plat' },
          { name: 'Riz biryani', description: 'Aux épices', type: 'Accompagnement' },
          {
            name: 'Lassi à la mangue',
            description: 'Boisson yogourt traditionnelle',
            type: 'Dessert',
          },
        ],
        image: 'assets/pictures/rest003.jpg',
        price: '22€',
      },

      // Menus Dîner
      {
        id: 4,
        section: 'dinner',
        category: 'Menu Gourmet',
        items: [
          { name: 'Velouté de champignons', description: 'À la truffe', type: 'Entrée' },
          { name: 'Magret de canard', description: 'Sauce aux figues', type: 'Plat' },
          { name: 'Purée de patates douces', description: 'Onctueuse', type: 'Accompagnement' },
          { name: 'Fondant au chocolat', description: 'Glace vanille', type: 'Dessert' },
        ],
        image: 'assets/pictures/top.jpeg',
        price: '45€',
      },
      {
        id: 5,
        section: 'dinner',
        category: 'Menu Italien',
        items: [
          { name: 'Bruschetta', description: 'Tomate-basilic', type: 'Entrée' },
          { name: 'Risotto aux cèpes', description: 'Et parmesan', type: 'Plat' },
          { name: 'Légumes grillés', description: "À l'italienne", type: 'Accompagnement' },
          { name: 'Tiramisu', description: 'Classique', type: 'Dessert' },
        ],
        image: 'assets/pictures/lost.jpeg',
        price: '35€',
      },

      // Spécialités Africaines
      {
        id: 6,
        section: 'african',
        category: 'Poulet Yassa',
        description: 'Poulet mariné au citron, moutarde, ail, oignons — servi avec du riz',
        origin: 'Sénégal',
        image: 'assets/pictures/rest011.jpeg',
        price: '18€',
      },
      {
        id: 7,
        section: 'african',
        category: 'Thieboudienne',
        description: 'Riz au poisson, légumes variés et épices — plat complet et populaire',
        origin: 'Sénégal',
        image: 'assets/pictures/rest8.jpeg',
        price: '20€',
      },
      {
        id: 8,
        section: 'african',
        category: 'Attiéké & Poisson Grillé',
        description: 'Semoule de manioc avec poisson grillé, tomate et oignon',
        origin: "Côte d'Ivoire",
        image: 'assets/pictures/rest10.jpeg',
        price: '19€',
      },
      {
        id: 9,
        section: 'african',
        category: 'Maafe',
        description: "Ragoût d'arachide avec viande et légumes — riche et nourrissant",
        origin: 'Mali, Sénégal',
        image: 'assets/pictures/rest010.jpeg',
        price: '21€',
      },

      // Boissons
      {
        id: 10,
        section: 'drinks',
        category: 'Jus Maison',
        items: [
          {
            name: 'Jus Exotique',
            description: 'Mangue, ananas, fruit de la passion — doux et sucré',
            price: '6€',
          },
          {
            name: 'Jus Détox Vert',
            description: 'Concombre, pomme verte, céleri, gingembre — acidulé',
            price: '7€',
          },
          {
            name: 'Jus Tropical',
            description: 'Papaye, ananas, citron vert — fruité et frais',
            price: '6€',
          },
        ],
        image: 'assets/pictures/jus1.jpeg',
      },
      {
        id: 11,
        section: 'drinks',
        category: 'Vins & Cocktails',
        items: [
          { name: 'Bordeaux rouge', description: 'Accompagne le Menu Gourmet', price: '8€/verre' },
          { name: 'Kir royal', description: 'Cocktail signature', price: '10€' },
          { name: 'Mocktail framboise-citron', description: 'Sans alcool', price: '7€' },
        ],
        image: 'assets/pictures/jus2.jpg',
      },
    ]);

    const filteredMenu = computed(() => menu.value.filter((i) => i.section === menuTab.value));

    // contact & reservation
    const contact = ref({ name: '', email: '', message: '' });
    const res = ref({ name: '', email: '', date: '', time: '', people: 2 });
    const contactSent = ref(false);
    const resSent = ref(false);

    function submitContact() {
      contactSent.value = true;
      setTimeout(() => (contactSent.value = false), 4000);
      // In real app: send to API
    }
    function submitReservation() {
      resSent.value = true;
      setTimeout(() => (resSent.value = false), 4000);
    }

    return {
      view,
      go,
      menuTab,
      filteredMenu,
      contact,
      res,
      submitContact,
      submitReservation,
      contactSent,
      resSent,
    };
  },
}).mount('#app');
