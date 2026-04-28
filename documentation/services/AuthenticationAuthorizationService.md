# AuthenticationAuthorizationService

A list of all methods in the `AuthenticationAuthorizationService` service. Click on the method name to view detailed information about that method.

| Methods                                           | Description |
| :------------------------------------------------ | :---------- |
| [login](#login)                                   |             |
| [logout](#logout)                                 |             |
| [userActivateDeActivate](#useractivatedeactivate) |             |
| [checkCurrentAuth](#checkcurrentauth)             |             |

## login

- HTTP Method: `POST`
- Endpoint: `/api/v1.0/auth/login`

**Parameters**

| Name | Type                                      | Required | Description       |
| :--- | :---------------------------------------- | :------- | :---------------- |
| body | [LoginRequest](../models/LoginRequest.md) | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { LoginRequest, SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const loginRequest: LoginRequest = {
    email: 'test@gmail.com',
    password: 'mypassword123',
  };

  const data = await syntaxilitYBackendExpressKit.authenticationAuthorization.login(loginRequest);

  console.log(data);
})();
```

## logout

- HTTP Method: `POST`
- Endpoint: `/api/v1.0/auth/logout`

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.authenticationAuthorization.logout();

  console.log(data);
})();
```

## userActivateDeActivate

- HTTP Method: `PUT`
- Endpoint: `/api/v1.0/users/activate-deactivate/7`

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data =
    await syntaxilitYBackendExpressKit.authenticationAuthorization.userActivateDeActivate();

  console.log(data);
})();
```

## checkCurrentAuth

- HTTP Method: `GET`
- Endpoint: `/api/v1.0/auth`

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.authenticationAuthorization.checkCurrentAuth();

  console.log(data);
})();
```
