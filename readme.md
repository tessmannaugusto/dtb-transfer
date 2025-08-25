# DynamoDB Table Transfer Script

Este projeto é um script em **Node.js** para transferir registros entre duas tabelas DynamoDB (source → target). O comportamento é configurado pelo arquivo `config.json`.

## Pré-requisitos

* Node.js instalado (>= 14.x recomendado)
* Credenciais AWS válidas com permissão de leitura na tabela de origem e escrita na tabela de destino

## Configuração

O arquivo `config.json` define como a transferência será executada:

```json
{
  "source": {
    "region": "sa-east-1",
    "table": "test-script-transfer-dev",
    "credentials": {
      "accessKeyId": "",
      "secretAccessKey": "",
      "sessionToken": ""
    }
  },
  "target": {
    "region": "sa-east-1",
    "table": "test-script-transfer-hom",
    "credentials": {
      "accessKeyId": "",
      "secretAccessKey": "",
      "sessionToken": ""
    }
  },
  "specificRegisters": true,
  "registerList": ["2"],
  "batchSize": 25
}
```

### Campos do `config.json`:

* **source / target**
  * `region`: Região AWS da tabela
  * `table`: Nome da tabela DynamoDB
  * `credentials`: Credenciais AWS (se estiver usando `aws configure`, pode deixar vazio)

* **specificRegisters**
  * `true`: Transfere apenas registros específicos da `registerList`
  * `false`: Transfere todos os registros da tabela

* **registerList**: Lista de chaves (partition keys) a serem transferidas (quando `specificRegisters = true`)

* **batchSize**: Número máximo de registros por batch no `batchWrite` (máx. 25)

## Como rodar

1. Instale dependências:
   ```bash
   npm install
   ```

2. Configure o `config.json` com os dados da sua tabela e credenciais

3. Execute a transferência:
   ```bash
   node transferDynamo.js
   ```