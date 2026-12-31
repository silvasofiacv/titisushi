# Titi Sushi Lounge

Site estático do menu, encomendas e reservas do Titi Sushi Lounge, publicado em [titisushi.com](https://titisushi.com) via GitHub Pages.

## Estrutura

```
.
├── index.html            # Página principal (só HTML)
├── CNAME                 # Domínio personalizado do GitHub Pages
├── css/
│   └── styles.css        # Todos os estilos
├── js/
│   ├── config.js         # Configuração (WhatsApp, Notion, reservas)
│   ├── menu-data.js      # Itens do menu, preços e fotos
│   ├── i18n.js           # Traduções PT/EN
│   └── app.js            # Lógica: menu, carrinho, encomendas, reservas
└── assets/
    └── images/
        └── menu/         # Fotos dos pratos e bebidas
```

A ordem dos scripts no `index.html` é importante: `config.js` → `menu-data.js` → `i18n.js` → `app.js`.

## Editar o menu

- **Preços, nomes, descrições:** `js/menu-data.js`
- **Traduções em inglês:** `js/i18n.js`
- **Nova foto:** coloque o `.jpg` em `assets/images/menu/` e use `"photo": "assets/images/menu/nome-do-ficheiro.jpg"` no item.

## Ver localmente

Abra o `index.html` no browser, ou sirva a pasta:

```
python3 -m http.server 8000
```

e abra http://localhost:8000.
