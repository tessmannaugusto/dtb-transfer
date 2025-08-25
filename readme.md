# DynamoDB Table Transfer Script

This project is a **Node.js** script to transfer records between two DynamoDB tables (source → target). The behavior is configured by the `config.json` file.

## Prerequisites

* Node.js installed (>= 14.x recommended)
* Valid AWS credentials with read permission on the source table and write permission on the target table

## Configuration

The `config.json` file defines how the transfer will be executed:

```json
{
  "source": {
    "region": "sa-east-1",
    "table": "ivr-prompts-stage-a33",
    "credentials": {
      "accessKeyId": "",
      "secretAccessKey": "",
      "sessionToken": ""
    }
  },
  "target": {
    "region": "sa-east-1",
    "table": "ivr-prompts-prod-a34",
    "credentials": {
      "accessKeyId": "",
      "secretAccessKey": "",
      "sessionToken": ""
    }
  },
  "specificRegisters": true,
  "registerPartitionKey": "id",
  "registerSortKey": "promptId",
  "registerList": [
    {
      "partitionKey": "0",
      "sortKey": "routePrompt2"
    },
    {
      "partitionKey": "0",
      "sortKey": "recoverInvoicePostPaid2Prompt"
    },
    {
      "partitionKey": "0",
      "sortKey": "registerInMidirectv2Prompt"
    }
  ],
  "batchSize": 25
}
```

### `config.json` Fields:

* **source / target**
  * `region`: AWS region of the table
  * `table`: DynamoDB table name
  * `credentials`: AWS credentials (can be left empty if using `aws configure`)

* **specificRegisters**
  * `true`: Transfers only specific records from `registerList`
  * `false`: Transfers all records from the table

* **registerPartitionKey**: Name of the attribute that serves as partition key in the table

* **registerSortKey**: Name of the attribute that serves as sort key in the table (optional - only include if the table has a sort key)

* **registerList**: List of records to be transferred (when `specificRegisters = true`). Each object must contain:
  * `partitionKey`: Value of the record's partition key
  * `sortKey`: Value of the record's sort key (optional - only include if the table has a sort key)

* **batchSize**: Maximum number of records per batch in `batchWrite` (max. 25)

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure the `config.json` with your table data and credentials

3. Execute the transfer:
   ```bash
   node transferDynamo.js
   ```