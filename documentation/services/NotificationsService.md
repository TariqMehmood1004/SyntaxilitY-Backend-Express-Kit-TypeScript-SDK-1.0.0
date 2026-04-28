# NotificationsService

A list of all methods in the `NotificationsService` service. Click on the method name to view detailed information about that method.

| Methods                                                 | Description |
| :------------------------------------------------------ | :---------- |
| [getAllUnreadNotifications](#getallunreadnotifications) |             |
| [getAllReadNotifications](#getallreadnotifications)     |             |
| [readNotification](#readnotification)                   |             |

## getAllUnreadNotifications

- HTTP Method: `GET`
- Endpoint: `/api/v1.0/notifications/unread`

**Parameters**

| Name   | Type   | Required | Description |
| :----- | :----- | :------- | :---------- |
| page   | string | ❌       |             |
| limit  | string | ❌       |             |
| search | string | ❌       |             |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.notifications.getAllUnreadNotifications({
    page: '1',
    limit: '30',
    search: 'title or message',
  });

  console.log(data);
})();
```

## getAllReadNotifications

- HTTP Method: `GET`
- Endpoint: `/api/v1.0/notifications/read`

**Parameters**

| Name   | Type   | Required | Description |
| :----- | :----- | :------- | :---------- |
| page   | string | ❌       |             |
| limit  | string | ❌       |             |
| search | string | ❌       |             |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.notifications.getAllReadNotifications({
    page: '1',
    limit: '30',
    search: 'search',
  });

  console.log(data);
})();
```

## readNotification

- HTTP Method: `PUT`
- Endpoint: `/api/v1.0/notifications/read`

**Parameters**

| Name           | Type   | Required | Description |
| :------------- | :----- | :------- | :---------- |
| notificationId | string | ❌       |             |

**Return Type**

`any`

**Example Usage Code Snippet**

```typescript
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.notifications.readNotification({
    notificationId: '1',
  });

  console.log(data);
})();
```
