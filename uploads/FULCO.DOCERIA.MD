Atue como um Engenheiro Frontend Sênior e UI/UX Designer especialista em desenvolvimento Mobile-First. 

Quero que você crie o frontend completo de uma Single Page Application (SPA) para uma loja de Doces Gourmet por Encomenda. O foco absoluto deste projeto deve ser a experiência Mobile, já que mais de 90% dos acessos virão de smartphones. A interface precisa ser extremamente fluida, com design responsivo impecável, elementos fáceis de tocar com o polegar (thumb-zone) e navegação intuitiva.

Como usaremos apenas o frontend (sem backend real), utilize o estado local do React (ou a ferramenta de stack padrão do seu Artifact) para simular o funcionamento completo das telas. Crie um Mock State robusto para que eu possa testar a alternância entre a visão do Cliente e a visão do Admin.

A aplicação deve conter as seguintes seções e características obrigatórias:

---

### 1. DESIGN & RESPONSIVIDADE MOBILE-FIRST (Foco Principal)
- **UI/UX Mobile:** Botões de ação (CTAs) grandes e fáceis de clicar no celular, espaçamentos bem definidos para evitar cliques errados e inputs de formulário otimizados para teclados mobile.
- **Visual Premium:** Cores atraentes (tons pastéis modernos, dourado, marrom chocolate), tipografia elegante e animações suaves de fade-in que não pesem na performance do celular.
- **Navegação Inteligente:** No mobile, inclua uma barra de navegação inferior fixa (Bottom Navigation Bar) ou um menu hambúrguer muito limpo para acesso rápido ao Cardápio, Carrinho e Admin.

### 2. HOME PAGE (Visão do Cliente)
- **Hero Section:** Frase de impacto, imagens que gerem desejo imediato e botão de destaque "Ver Cardápio & Encomendar".
- **Efeito Parallax Adaptado:** Seções de transição utilizando imagens de fundo com efeito parallax (ou efeito de scroll moderno simulado via CSS que funcione perfeitamente e de forma leve no mobile).
- **Seção de Destaques:** Apresentação dos doces mais vendidos com preços chamativos e botões de compra rápida.

### 3. SISTEMA DE CARDÁPIO E CARRINHO (Fluxo de Compra)
- Ao clicar em "Comprar" ou "Ver Cardápio", a tela deve rolar suavemente ou abrir a seção da Loja.
- **Filtros Rápidos em Carrossel:** No mobile, as categorias ("Bolos", "Brigadeiros", "Tortas") devem estar em um carrossel horizontal deslizável com o dedo.
- **Cards dos Produtos:** Layout em grid que se adapta perfeitamente (1 coluna no mobile, múltiplas no desktop). Cada card deve ter imagem, título, preço bem visível e botão "Adicionar" com seletor de quantidade bem destacado.
- **Carrinho Lateral/Bottom Sheet:** No mobile, o carrinho deve abrir como um "Bottom Sheet" (aba que puxa de baixo para cima) ou gaveta lateral ocupando a tela inteira de forma limpa. Deve conter a lista de itens, subtotal e um campo obrigatório para o cliente digitar o "Endereço Completo de Entrega/Retirada".
- **Botão Finalizar Pedido:** Deve gerar dinamicamente o link do WhatsApp (`https://wa.me/`). A mensagem para o WhatsApp deve ir perfeitamente formatada com quebras de linha (`%0A`), listando: produtos, quantidades, valores, total geral e o endereço de entrega do cliente.

### 4. PAINEL ADMINISTRATIVO (Gerenciador do Cardápio)
- Crie um botão discreto de "Acesso Admin". Esse painel também precisa ser 100% responsivo para que o dono da loja consiga alterar preços pelo próprio celular.
- **Gerenciamento Completo (CRUD Mockado):** O admin deve conseguir:
  - Adicionar novos doces (Nome, Preço, Categoria, Descrição e URL da imagem).
  - Editar os valores, imagens e textos dos produtos existentes.
  - Excluir produtos do cardápio.
- As alterações feitas no painel Admin devem refletir instantaneamente no cardápio da Home Page do cliente.

---

### REQUISITOS TÉCNICOS:
- Use ícones do Lucide React (carrinho, engrenagem de admin, whatsapp, localização).
- Garanta que o layout quebre e se adapte perfeitamente se eu abrir em um Desktop, mantendo a elegância visual em telas grandes, mas priorizando a usabilidade móvel.

Por favor, gere esta aplicação completa dentro do preview do Artifact para que eu possa interagir e testar toda a usabilidade mobile e desktop.