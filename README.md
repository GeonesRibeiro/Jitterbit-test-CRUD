# Jitterbit-API-CRUD

API REST simples para gerenciamento de pedidos (orders) usando Node.js, Express e MongoDB.

Funcionalidades:
- Criar pedido: `POST /order`
- Buscar pedido: `GET /order/:orderId`
- Listar pedidos: `GET /order/list`
- Atualizar pedido: `PUT /order/:orderId`
- Deletar pedido: `DELETE /order/:orderId`

Como rodar localmente:

1. Instalar dependências

```powershell
npm install
```

2. Configurar o MongoDB (via `MONGODB_URI` em `.env`) ou usar o padrão `mongodb://127.0.0.1:27017/ordersdb`.

3. Iniciar o servidor

```powershell
npm start
```

Testes rápidos (PowerShell):

- Listar pedidos:
```powershell
Invoke-RestMethod -Uri 'http://localhost:3000/order/list' -Method GET
```

- Criar pedido (exemplo):
```powershell
$body = @{
  numeroPedido = 'v1001'
  valorTotal = 100
  dataCriacao = (Get-Date).ToString('o')
  items = @(@{ idItem = '1'; quantidadeItem = 1; valorItem = 100 })
} | ConvertTo-Json -Depth 10

Invoke-RestMethod -Uri 'http://localhost:3000/order' -Method POST -Body $body -ContentType 'application/json'
```

Observações:
- A rota `/order/list` foi reorganizada para evitar conflito com `/order/:orderId`.
- Removi a interface web estática; a API agora é consumida apenas por chamadas HTTP.

Licença: sem licença especificada.
