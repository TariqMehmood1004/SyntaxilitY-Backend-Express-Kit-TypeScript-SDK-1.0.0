# TokenizationService

A list of all methods in the `TokenizationService` service. Click on the method name to view detailed information about that method.

| Methods                       | Description |
| :---------------------------- | :---------- |
| [refreshToken](#refreshtoken) |             |

## refreshToken

- HTTP Method: `POST`
- Endpoint: `/api/v1.0/token/refresh`

**Parameters**

| Name | Type                                                    | Required | Description       |
| :--- | :------------------------------------------------------ | :------- | :---------------- |
| body | [RefreshTokenRequest](../models/RefreshTokenRequest.md) | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { RefreshTokenRequest, SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const refreshTokenRequest: RefreshTokenRequest = {
    refreshToken: '{{TOKEN}}',
  };

  const data = await syntaxilitYBackendExpressKit.tokenization.refreshToken(refreshTokenRequest);

  console.log(data);
})();
```
