const AWS = require("aws-sdk");
const config = require("./config.json");

const sourceDynamoTable = new AWS.DynamoDB.DocumentClient({
  region: config.source.region,
  credentials: config.source.credentials,
});

const targetDynamoTable = new AWS.DynamoDB.DocumentClient({
  region: config.target.region,
  credentials: config.target.credentials,
});

async function scanAllItems(lastKey = undefined, items = []) {
  const params = {
    TableName: config.source.table,
    ExclusiveStartKey: lastKey,
  };
  const result = await sourceDynamoTable.scan(params).promise();
  const combinedItems = items.concat(result.Items);
  if (result.LastEvaluatedKey) {
    return scanAllItems(result.LastEvaluatedKey, combinedItems);
  }
  return combinedItems;
}

async function getSpecificItems(registers = []) {
  const returnedItems = [];
  for (const register of registers) {
    const params = {
      TableName: config.source.table,
      Key: {
        [config.registerPartitionKey]: register.partitionKey,
        ...(config.registerSortKey ? { [config.registerSortKey]: register.sortKey } : {})
      }
    };
    console.log(params)
    const response = await sourceDynamoTable.get(params).promise();
    if (response.Item) {
      returnedItems.push(response.Item);
    }
  }
  return returnedItems;
}

async function writeBatch(items) {
  const chunks = [];
  while (items.length) {
    chunks.push(items.splice(0, config.batchSize));
  }

  for (const chunk of chunks) {
    const params = {
      RequestItems: {
        [config.target.table]: chunk.map((item) => ({
          PutRequest: { Item: item },
        })),
      },
    };
    await targetDynamoTable.batchWrite(params).promise();
  }
}

(async () => {
  let items = [];
  if (config.specificRegisters) {
    items = await getSpecificItems(config.registerList);
    console.log(items);
  } else {
    items = await scanAllItems();
  }
  console.log(`Total de registros encontrados: ${items.length}`);
  await writeBatch([...items]);
  console.log(
    "Migração concluída com sucesso para a tabela:",
    config.target.table
  );
})();
