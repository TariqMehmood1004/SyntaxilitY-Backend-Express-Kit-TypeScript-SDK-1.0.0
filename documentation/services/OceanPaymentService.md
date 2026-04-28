# OceanPaymentService

A list of all methods in the `OceanPaymentService` service. Click on the method name to view detailed information about that method.

| Methods                         | Description |
| :------------------------------ | :---------- |
| [createPayment](#createpayment) |             |

## createPayment

- HTTP Method: `POST`
- Endpoint: `/api/v1.0/ocean-payment/create-payment`

**Parameters**

| Name | Type                                                      | Required | Description       |
| :--- | :-------------------------------------------------------- | :------- | :---------------- |
| body | [CreatePaymentRequest](../models/CreatePaymentRequest.md) | ✅       | The request body. |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { CreatePaymentRequest, SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const createPaymentRequest: CreatePaymentRequest = {
    orderNumber: 'ORDER_123456',
    amount: '100.00',
    currency: 'USD',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    city: 'New York',
    address: '123 Main Street',
    zip: '10001',
    productName: 'Sample Product',
  };

  const data = await syntaxilitYBackendExpressKit.oceanPayment.createPayment(createPaymentRequest);

  console.log(data);
})();
```
