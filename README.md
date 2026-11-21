# Taberna d'Bolo — site e cardápio digital

## Como visualizar
1. Extraia o arquivo ZIP.
2. Abra `index.html` no navegador. Não é necessário instalar dependências ou compilar.

## O que já funciona
- Layout responsivo para celular e computador.
- Filtros de categorias.
- Adição e remoção de itens no carrinho.
- Cálculo automático do total.
- Finalização que monta a mensagem e abre o WhatsApp da loja.

## Dados utilizados
- WhatsApp: (85) 98237-460
- Instagram: @tabernadebolo
- Produtos e preços inseridos conforme as informações visíveis no material enviado.

## Antes de publicar
- Confirmar os preços, nomes e disponibilidade dos produtos.
- Substituir/atualizar fotos ilustrativas e a imagem de vitrine por fotos oficiais dos bolos.
- Confirmar endereço, horário de atendimento, área/taxa de entrega e formas de pagamento; esses dados não foram informados no material recebido.
- O logotipo foi recortado do print enviado. Para melhor qualidade, usar o arquivo original da marca.
- Hospedar os arquivos em um serviço de hospedagem estática ou no domínio da loja.

O site é uma vitrine/cardápio com pedido via WhatsApp. Não é um sistema de pagamento online nem um painel administrativo.

## Imagens individuais dos produtos
Cada item possui a propriedade `image` na constante `products`, em `js/app.js`.
As imagens devem ser colocadas em `assets/produtos/` com os nomes indicados em
`assets/produtos/LEIA-ME.txt`. Se alguma foto ainda não existir, o card mostra
uma ilustração decorativa como alternativa.
