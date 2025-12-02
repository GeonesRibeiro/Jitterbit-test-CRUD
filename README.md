# Jitterbit-API-CRUD

Projeto de teste: API REST CRUD para gerenciamento de pedidos (orders) usando Node.js, Express e MongoDB.

Descrição

Esta API fornece operações básicas de criação, leitura, atualização e exclusão (CRUD) de pedidos. Não inclui interface web; a interação é feita via chamadas HTTP.

Endpoints

- Criar pedido: `POST /order`
- Buscar pedido por ID: `GET /order/:orderId`
- Listar pedidos: `GET /order/list`
- Atualizar pedido: `PUT /order/:orderId`
- Deletar pedido: `DELETE /order/:orderId`

Modelo de dados (resumido)

- `orderId` (string) — identificador único do pedido
- `value` (number) — valor total do pedido
- `creationDate` (date) — data de criação
- `items` (array) — lista de itens com `productId`, `quantity`, `price`

Configuração e conexão com o banco

- A aplicação usa Mongoose para conectar ao MongoDB.
- Variável de ambiente: `MONGODB_URI`. Se não definida, o padrão é:

```
mongodb://127.0.0.1:27017/ordersdb
```

Como executar

1. Instalar dependências

```
npm install
```

2. Configurar `MONGODB_URI` (opcional)

Crie um arquivo `.env` na raiz com a variável `MONGODB_URI` ou deixe o padrão.

3. Iniciar o servidor

```
npm start
```

O servidor inicia por padrão na porta `3000` (pode ser alterada com a variável `PORT`).

Chamada dos métodos - Thunder Client





Sem licença especificada.
