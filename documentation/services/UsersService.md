# UsersService

A list of all methods in the `UsersService` service. Click on the method name to view detailed information about that method.

| Methods              | Description |
| :------------------- | :---------- |
| [get\_](#get_)       |             |
| [post](#post)        |             |
| [put](#put)          |             |
| [delete\_](#delete_) |             |

## get\_

- HTTP Method: `GET`
- Endpoint: `/api/v1.0/users`

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.users.get_();

  console.log(data);
})();
```

## post

- HTTP Method: `POST`
- Endpoint: `/api/v1.0/users`

**Parameters**

| Name | Type                                    | Required | Description       |
| :--- | :-------------------------------------- | :------- | :---------------- |
| body | [PostRequest](../models/PostRequest.md) | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { PostRequest, SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const postRequest: PostRequest = {
    username: 'test',
    email: 'test@gmail.com',
    password: 'mypassword123',
    roleId: 2,
  };

  const data = await syntaxilitYBackendExpressKit.users.post(postRequest);

  console.log(data);
})();
```

## put

- HTTP Method: `PUT`
- Endpoint: `/api/v1.0/users/8`

**Parameters**

| Name | Type                                            | Required | Description       |
| :--- | :---------------------------------------------- | :------- | :---------------- |
| body | [UsersPutRequest](../models/UsersPutRequest.md) | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit, UsersPutRequest } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const usersPutRequest: UsersPutRequest = {
    username: 'test',
    email: 'test@example.com',
    password: 'mypassword@123',
    roleId: 2,
  };

  const data = await syntaxilitYBackendExpressKit.users.put(usersPutRequest);

  console.log(data);
})();
```

## delete\_

- HTTP Method: `DELETE`
- Endpoint: `/api/v1.0/users/6`

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.users.delete_();

  console.log(data);
})();
```
