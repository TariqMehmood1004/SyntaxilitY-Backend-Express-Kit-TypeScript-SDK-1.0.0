# RolesService

A list of all methods in the `RolesService` service. Click on the method name to view detailed information about that method.

| Methods              | Description |
| :------------------- | :---------- |
| [post](#post)        |             |
| [put](#put)          |             |
| [get\_](#get_)       |             |
| [delete\_](#delete_) |             |

## post

- HTTP Method: `POST`
- Endpoint: `/api/v1.0/roles`

**Parameters**

| Name | Type | Required | Description       |
| :--- | :--- | :------- | :---------------- |
| body | any  | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const input = {};

  const data = await syntaxilitYBackendExpressKit.roles.post(input);

  console.log(data);
})();
```

## put

- HTTP Method: `PUT`
- Endpoint: `/api/v1.0/roles/1`

**Parameters**

| Name | Type                                            | Required | Description       |
| :--- | :---------------------------------------------- | :------- | :---------------- |
| body | [RolesPutRequest](../models/RolesPutRequest.md) | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { RolesPutRequest, SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const rolesPutRequest: RolesPutRequest = {
    name: 'Manager',
  };

  const data = await syntaxilitYBackendExpressKit.roles.put(rolesPutRequest);

  console.log(data);
})();
```

## get\_

- HTTP Method: `GET`
- Endpoint: `/api/v1.0/roles`

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.roles.get_();

  console.log(data);
})();
```

## delete\_

- HTTP Method: `DELETE`
- Endpoint: `/api/v1.0/roles/1`

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.roles.delete_();

  console.log(data);
})();
```
