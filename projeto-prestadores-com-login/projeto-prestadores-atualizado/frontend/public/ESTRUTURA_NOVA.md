# 🎯 Nova Estrutura do Projeto Clicke

## 📋 Resumo das Mudanças

O projeto foi reorganizado para facilitar a manutenção e escalabilidade. Agora cada página tem seus próprios arquivos HTML, CSS e JavaScript, tudo organizado em pastas específicas.

## 📁 Estrutura de Diretórios

```
frontend/public/
├── pages/                          # Páginas da aplicação
│   ├── login/
│   │   ├── login.html             # Estrutura HTML
│   │   ├── login.css              # Estilos específicos
│   │   └── login.js               # Lógica JavaScript
│   │
│   ├── home/
│   │   ├── home.html
│   │   ├── home.css
│   │   └── home.js
│   │
│   ├── busca/
│   │   ├── busca.html
│   │   ├── busca.css
│   │   └── busca.js
│   │
│   ├── servicos/
│   │   ├── servicos.html
│   │   ├── servicos.css
│   │   └── servicos.js
│   │
│   ├── perfil/
│   │   ├── perfil.html
│   │   ├── perfil.css
│   │   └── perfil.js
│   │
│   └── dashboard/
│       ├── dashboard.html
│       ├── dashboard.css
│       └── dashboard.js
│
├── shared/                         # Código compartilhado
│   ├── css/
│   │   ├── global.css             # Estilos globais
│   │   ├── responsive.css         # Responsividade
│   │   └── assets.css             # Componentes
│   │
│   ├── js/
│   │   ├── api.js                 # Chamadas para API
│   │   ├── auth.js                # Autenticação
│   │   ├── utils.js               # Funções utilitárias
│   │   └── navigation.js           # Sistema de navegação
│   │
│   └── components/                # Componentes reutilizáveis
│       ├── header.html
│       ├── footer.html
│       └── navbar.html
│
├── images/                         # Imagens do projeto
│   ├── icons/
│   ├── logos/
│   └── backgrounds/
│
├── css/                            # CSS legado (será descontinuado)
├── js/                             # JS legado (será descontinuado)
│
├── index.html                      # Arquivo antigo (MANTER COMO BACKUP)
├── index-novo.html                 # Novo arquivo com nova estrutura
└── ESTRUTURA_NOVA.md              # Este arquivo
```

## 🚀 Como Usar a Nova Estrutura

### 1. Editar uma Página

Se você quer editar a página **Home**, tudo está em uma pasta:

```
pages/home/
├── home.html    ← Estrutura
├── home.css     ← Estilos
└── home.js      ← Lógica
```

**Antes:** Procurava em `index.html`, `js/home.js`, `css/style.css`, etc.  
**Agora:** Tudo em `pages/home/`

### 2. Adicionar uma Nova Página

1. Crie uma pasta em `pages/nova-pagina/`
2. Crie 3 arquivos:
   - `nova-pagina.html`
   - `nova-pagina.css`
   - `nova-pagina.js`
3. Adicione a página em `shared/js/navigation.js`:

```javascript
const pageManager = {
  pages: {
    'nova-pagina': { 
      html: 'pages/nova-pagina/nova-pagina.html', 
      js: 'pages/nova-pagina/nova-pagina.js', 
      css: 'pages/nova-pagina/nova-pagina.css',
      requiresAuth: true
    }
  }
};
```

4. Use para navegar:
```javascript
pageManager.navigate('nova-pagina', { param: 'valor' });
```

### 3. Usar Código Compartilhado

Arquivos em `shared/js/` estão disponíveis globalmente:

```javascript
// Fazer chamada de API
await api.busca.categorias();

// Autenticação
token.isValid();
usuario.get();

// Navegação
pageManager.navigate('home');

// Utilitários
debounce(function, delay);
```

## 🔄 Sistema de Navegação

O `navigation.js` gerencia o carregamento de páginas dinamicamente:

```javascript
// Navegar para uma página
pageManager.navigate('home');

// Navegar com parâmetros
pageManager.navigate('servicos', { categoria: 'eletrica' });

// Obter parâmetro da URL
const categoria = pageManager.getParam('categoria');
```

## 📝 Exemplo: Criar Página Nova

### Passo 1: Criar pasta e arquivos

```bash
mkdir -p pages/exemplo
touch pages/exemplo/exemplo.html
touch pages/exemplo/exemplo.css
touch pages/exemplo/exemplo.js
```

### Passo 2: Criar HTML (`pages/exemplo/exemplo.html`)

```html
<div class="exemplo-container">
  <h1>Página Exemplo</h1>
  <p>Conteúdo aqui</p>
</div>
```

### Passo 3: Criar CSS (`pages/exemplo/exemplo.css`)

```css
.exemplo-container {
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
}
```

### Passo 4: Criar JS (`pages/exemplo/exemplo.js`)

```javascript
document.addEventListener('DOMContentLoaded', () => {
  console.log('Página exemplo carregada');
  // Sua lógica aqui
});
```

### Passo 5: Registrar em `shared/js/navigation.js`

```javascript
'exemplo': { 
  html: 'pages/exemplo/exemplo.html', 
  js: 'pages/exemplo/exemplo.js', 
  css: 'pages/exemplo/exemplo.css',
  requiresAuth: true
}
```

### Passo 6: Usar em outro lugar

```html
<a href="#exemplo">Ir para Exemplo</a>
```

ou via JavaScript:

```javascript
pageManager.navigate('exemplo');
```

## ✅ Checklist de Migração

- [x] Criar estrutura de pastas
- [x] Separar páginas em pastas individuais
- [x] Criar sistema de navegação
- [x] Copiar código compartilhado para `shared/`
- [x] Criar `index-novo.html`
- [ ] Testar todas as páginas
- [ ] Migrar código antigo para novas páginas
- [ ] Remover arquivos antigos
- [ ] Fazer commit e push

## 🔗 Arquivos Importantes

| Arquivo | Propósito |
|---------|-----------|
| `index-novo.html` | Novo ponto de entrada (usar este) |
| `index.html` | Arquivo antigo (BACKUP) |
| `shared/js/navigation.js` | Sistema de navegação |
| `shared/js/api.js` | Chamadas para API |
| `shared/js/auth.js` | Autenticação |
| `shared/js/utils.js` | Funções utilitárias |

## 🐛 Troubleshooting

### Problema: Página não carrega

**Solução:** Verifique se:
1. O arquivo HTML existe em `pages/[nome]/[nome].html`
2. O arquivo JS existe em `pages/[nome]/[nome].js`
3. O arquivo CSS existe em `pages/[nome]/[nome].css`
4. A página está registrada em `shared/js/navigation.js`

### Problema: CSS não aplica

**Solução:** Certifique-se de que o link CSS em `navigation.js` está correto:
```javascript
css: 'pages/[nome]/[nome].css'
```

### Problema: JavaScript não executa

**Solução:** Verifique se o script está sendo carregado após o HTML:
```javascript
document.addEventListener('DOMContentLoaded', () => {
  // Seu código aqui
});
```

## 📚 Próximas Etapas

1. **Testar a nova estrutura** - Verifique se todas as páginas carregam corretamente
2. **Migrar código antigo** - Mova o código dos arquivos antigos para as novas páginas
3. **Remover arquivos antigos** - Delete `js/`, `css/` e `index.html` após migração
4. **Documentar mudanças** - Atualize documentação do projeto

## 💡 Dicas

- Mantenha `shared/js/` para código reutilizável
- Use `pages/` apenas para código específico da página
- Sempre use `pageManager.navigate()` para navegar entre páginas
- Teste responsividade em `shared/css/responsive.css`

## 📞 Suporte

Se tiver dúvidas sobre a nova estrutura, consulte este documento ou abra uma issue no repositório.

---

**Última atualização:** 03/02/2026  
**Versão:** 1.0
