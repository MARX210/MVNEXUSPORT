# Portfólio · Marx Vinicius Bispo | MV NEXUS

Site estático (HTML, CSS e JavaScript), sem build e sem bibliotecas externas. Estilo "construído ao vivo": cada bloco nasce como wireframe e agentes (cursores coloridos) puxam as letras, digitam os textos e encaixam os blocos. O botão "agentes" na barra de baixo liga e desliga o efeito.

## Estrutura
- `index.html`: conteúdo (sobre, tecnologias, formação, contato)
- `css/style.css`: estilos (mobile first)
- `js/data.js`: **seus dados**: contato e lista de projetos (`WORKS`)
- `js/main.js`: comportamento (agentes, construção ao vivo, filtros, janela de projeto)
- `assets/`: imagens e o vídeo da logo

## Adicionar ou editar um projeto
1. Coloque os prints em `assets/shots/` (computador 1200x750, celular 540x1169, .webp).
2. Em `js/data.js`, copie um item de `WORKS` e ajuste os campos (explicados no topo do arquivo).
3. `wip` coloca o projeto em "Em andamento". `FEATURED` define os destaques.
4. Faça commit e push: a Vercel publica sozinha.

## Publicar (GitHub + Vercel)
1. No GitHub, crie um repositório (ex.: `portfolio`) e envie todos os arquivos desta pasta (Add file > Upload files, ou `git push`).
2. Em vercel.com: **Add New > Project**, importe o repositório.
3. **Framework Preset: Other**, sem comando de build e sem pasta de saída. Clique em **Deploy**.

Cada novo push no GitHub gera uma nova versão do site.
