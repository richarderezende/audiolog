# AudioLog

Atividade MAPA de Front-End - Faculdade UniCesumar

## Relatório da Ativiadade

O projeto AudioLog foi criado para ser um espaço de reviews de álbuns musicais. Seguindo as orientações da atividade, montei um site completo, fácil de usar e com código limpo e organizado.

## Arquitetura e Páginas Interligadas

O site possui mais de quatro páginas conectadas por um menu de navegação funcional presente no topo de todas as telas. As principais são: Home, Reviews, Sobre e Contato. Tudo está separado de forma organizada (pastas para assets, css, js, imagens e páginas), seguindo boas práticas de desenvolvimento.

## Layout Responsivo e Escolhas de Design

A ideia foi trazer um visual minimalista, utilizando um "dark mode" nativo com fundo escuro e fontes claras (Inter e Syne). Usei HTML5 e CSS3 (aplicando Flexbox e Grid) para garantir um layout 100% responsivo, ou seja, que se adapta super bem em qualquer tamanho de tela, do celular ao monitor grande.

## Efeitos Interativos (JavaScript)

Para deixar a experiência mais rica, apliquei JavaScript puro criando efeitos interativos:
- Barras de notas dinâmicas: As barras de progresso e as notas mudam de cor sozinhas (verde para bom, amarelo para médio, vermelho para ruim) dependendo da pontuação do álbum.
- Filtro de busca em tempo real: Na página "Reviews", a barra de pesquisa filtra os cards de álbuns enquanto você digita, sem precisar recarregar a página.

## Formulário de Contato com Validação

A página de contato tem um formulário seguro e funcional. O JavaScript faz a validação na hora: se o usuário esquecer o nome, a mensagem ou digitar um e-mail em formato inválido, mensagens de erro aparecem na tela. Quando tudo está certinho, o formulário faz o envio real usando a API do FormSubmit via AJAX.

## SEO Básico

Para ajudar os buscadores (como o Google) a entenderem o site, utilizei conceitos básicos de SEO. Adicionei a tag `<meta description>` no `<head>` de todas as páginas resumindo o conteúdo delas. Além disso, o HTML é todo semântico, usando tags como `<header>`, `<nav>`, `<main>`, `<section>` e `<footer>` no lugar de divs soltas.

## Desafios Enfrentados

A parte mais puxada foi fazer o filtro de busca das reviews funcionar perfeitamente com os cards e amarrar a validação visual do formulário de contato no front-end para dar uma resposta amigável pra quem está acessando. Também tive certa dificuldade na exibição correta das faixas nas paginas de review individuais de cada álbum.

## Fontes

Todo o layout e código HTML/CSS/JS foram desenvolvidos do zero para a atividade. Para compor o visual e o funcionamento do site, foram utilizados os seguintes recursos de terceiros para garantir a licença adequada:
- **Tipografia:** Fontes gratuitas Inter e Syne disponibilizadas pelo **Google Fonts**.
- **Imagens:** Capas dos álbuns reproduzidas via link direto dos servidores do **Spotify** (`i.scdn.co`).
- **Ícones:** Ícone SVG musical renderizado via código direto no HTML retirado do Bootstrap. 
- **Envio de E-mail:** Funcionamento do formulário de contato feito através da API gratuita do **FormSubmit**.
