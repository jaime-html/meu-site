# Frontend - Eletrônica

Este repositório contém a interface frontend para o sistema de assistência técnica em eletrônica. O design foi desenvolvido com foco em profissionalismo, clareza e responsividade.

## 🚀 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica.
- **CSS3**: Estilização avançada com Variáveis (Custom Properties), Flexbox e CSS Grid.
- **Animações**: Transições suaves e efeitos de revelação ao rolar (scroll reveal).

## 📋 Funcionalidades do Design

1.  **Identidade Visual Técnica**: Uso de uma paleta de cores baseada em tons de azul (`#003366`) e cinza escuro, transmitindo confiança e tecnologia.
2.  **Marquee de Marcas**: Um letreiro dinâmico que exibe marcas parceiras, com interrupção inteligente no *hover*.
3.  **Layout Responsivo**: Adaptável a dispositivos móveis, tablets e desktops utilizando `grid-template-columns: repeat(auto-fit, ...)` e Media Queries.
4.  **Feedback Visual**: Botões e itens de navegação possuem estados de *hover* interativos (escala, brilho e sombras).
5.  **Otimização de Componentes**:
    - **Imagens de Serviços**: Ajustadas com `object-fit: cover` para manter a proporção sem distorcer.
    - **Barras de LED**: Tratamento especial com `mix-blend-mode` e `drop-shadow` para simular o brilho real dos componentes.

## 📂 Estrutura do CSS

O arquivo `style.css` está organizado da seguinte forma:

-   `:root`: Definição de tokens de design (cores).
-   `Gerais`: Reset básico e comportamento de scroll.
-   `Componentes`: Estilos específicos para o Header, Nav, Marquee e Footer.
-   `Layout`: Configuração da área principal (`main`) e seções.
-   `Animações`: Definição de `@keyframes` e classes de transição `.reveal`.
-   `Responsividade`: Ajustes para telas menores que 600px.

## 🛠️ Como Utilizar as Animações de Revelação

Para que os elementos com a classe `.reveal` funcionem, é necessário integrar um pequeno script JavaScript que adicione a classe `.active` quando o elemento entrar na área de visualização (viewport).

---

*Documentação gerada automaticamente para o projeto de Assistência Técnica Eletrônica.*
