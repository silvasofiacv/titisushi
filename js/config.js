const CONFIG = {
  whatsappNumber: "2385870256",

  maxTablesPerSlot: 4,
  slotDurationMins: 90,

  // Fonte do menu: "local" (js/menu-data.js), "sandbox" ou "production".
  // Para testar sem mudar o site publicado, abra a página com ?menu=sandbox.
  menuSource: "local",

  // API pública do Pagali Food (só leitura do menu, sem chave).
  pagali: {
    sandbox: {
      apiBase: "https://europe-west1-pagali-sandbox.cloudfunctions.net/api/v1",
      restaurantId: 5,
    },
    production: {
      apiBase: "https://api.pagali.cv/v1",
      restaurantId: 3,
    },
  },
};
