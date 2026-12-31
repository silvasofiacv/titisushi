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
│   ├── config.js         # Configuração (WhatsApp, reservas, fonte do menu)
│   ├── menu-data.js      # Menu local (alternativa à API)
│   ├── i18n.js           # Traduções PT/EN
│   ├── menu-source.js    # Carrega o menu do Pagali Food ou o local
│   └── app.js            # Lógica: menu, carrinho, encomendas, reservas
└── assets/
    └── images/
        └── menu/         # Fotos dos pratos e bebidas
```

A ordem dos scripts no `index.html` é importante: `config.js` → `menu-data.js` → `i18n.js` → `menu-source.js` → `app.js`.

## Fonte do menu

O menu pode vir da API pública do Pagali Food ou do ficheiro local `js/menu-data.js`. Escolhe-se em `CONFIG.menuSource` (`js/config.js`):

| Valor | Origem |
|---|---|
| `local` | `js/menu-data.js` (valor actual) |
| `sandbox` | Pagali Food sandbox, restaurante 5 |
| `production` | Pagali Food produção, restaurante 3 |

Para testar sem mudar o site publicado, abra a página com `?menu=sandbox`. Se a API falhar ou devolver o menu vazio, o site usa o menu local.

A API só aceita pedidos de domínios autorizados (CORS, tabela `pg_cors_origins` da Pagali). Para testar localmente use a porta 5173, que já está autorizada na sandbox. `titisushi.com` e `www.titisushi.com` ainda não estão autorizados.

## Editar o menu local

- **Preços, nomes, descrições:** `js/menu-data.js`
- **Traduções em inglês:** `js/i18n.js`
- **Nova foto:** coloque o `.jpg` em `assets/images/menu/` e use `"photo": "assets/images/menu/nome-do-ficheiro.jpg"` no item.

## Ver localmente

Abra o `index.html` no browser, ou sirva a pasta:

```
python3 -m http.server 5173
```

e abra http://localhost:5173 (ou http://localhost:5173/?menu=sandbox para o menu do Pagali Food).
