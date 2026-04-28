# JazzcashService

A list of all methods in the `JazzcashService` service. Click on the method name to view detailed information about that method.

| Methods     | Description |
| :---------- | :---------- |
| [pay](#pay) |             |

## pay

- HTTP Method: `POST`
- Endpoint: `/api/v1.0/jazzcash/pay`

**Parameters**

| Name | Type                                  | Required | Description       |
| :--- | :------------------------------------ | :------- | :---------------- |
| body | [PayRequest](../models/PayRequest.md) | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { PayRequest, SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const payRequest: PayRequest = {
    amount: 100,
    currency: 'PKR',
    returnUrl: 'http://localhost:5000/api/v1.0/jazzcash/callback',
    customerMobile: '032838848548',
    customerEmail: 'jhbbjch@gmail.com',
  };

  const data = await syntaxilitYBackendExpressKit.jazzcash.pay(payRequest);

  console.log(data);
})();
```
