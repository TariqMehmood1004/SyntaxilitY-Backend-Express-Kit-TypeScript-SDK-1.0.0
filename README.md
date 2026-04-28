# SyntaxilitYBackendExpressKit TypeScript SDK 1.0.0

Welcome to the SyntaxilitYBackendExpressKit SDK documentation. This guide will help you get started with integrating and using the SyntaxilitYBackendExpressKit SDK in your project.

## Versions

- SDK version: `1.0.0`

## About the API

## **Global Variables:**

Please create and assign all the KEY-VALUE in global environment.

- **IP:** PLC will provide us
- **BASE_URL:** http://{{IP}}:8084/openapi/v1
- **SIGN:** PLC will provide us the token for accessing the APIs which are provided to us.

## **API List Error in response body:**

| **Code** | **Message** |  
| 1000 | Success |  
| 1001 | Request Parameter Error |  
| 1006 | Service Busy |  
| 1009 | Invalid token |  
| 1022 | Signature errorx0; |

---

**NOTIFICATIONS EVENTS**

**\[New Notification\]**

socket.on("notifications:new", (data) => console.log("see all the new created notifications:", data));

**\[New Bulk Notifications\]**

socket.on("notifications:bulk_new", (data) => console.log("see all the new created notifications:", data));

## Table of Contents

- [Setup & Configuration](#setup--configuration)
  - [Supported Language Versions](#supported-language-versions)
  - [Installation](#installation)
- [Authentication](#authentication)
  - [API Key Authentication](#api-key-authentication)
- [Setting a Custom Timeout](#setting-a-custom-timeout)
- [Sample Usage](#sample-usage)
- [Services](#services)
- [Models](#models)

# Setup & Configuration

## Supported Language Versions

This SDK is compatible with the following versions: `TypeScript >= 4.8.4`

## Installation

To get started with the SDK, we recommend installing using `npm` or `yarn`:

```bash
npm install syntaxilitybackendexpresskit
```

or

```bash
yarn add syntaxilitybackendexpresskit
```

## Authentication

### API Key Authentication

The SyntaxilitYBackendExpressKit API uses API keys as a form of authentication. An API key is a unique identifier used to authenticate a user, developer, or a program that is calling the API.

#### Setting the API key

When you initialize the SDK, you can set the API key as follows:

```ts
const sdk = new SyntaxilitYBackendExpressKit({ apiKey: 'YOUR_API_KEY' });
```

If you need to set or update the API key after initializing the SDK, you can use:

```ts
const sdk = new SyntaxilitYBackendExpressKit();
sdk.apiKey = 'YOUR_API_KEY';
```

## Setting a Custom Timeout

You can set a custom timeout for the SDK's HTTP requests as follows:

```ts
const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({ timeout: 10000 });
```

# Sample Usage

Below is a comprehensive example demonstrating how to authenticate and call a simple endpoint:

```ts
import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.roles.get_();

  console.log(data);
})();
```

## Services

The SDK provides various services to interact with the API.

<details>
<summary>Below is a list of all available services with links to their detailed documentation:</summary>

| Name                                                                                               |
| :------------------------------------------------------------------------------------------------- |
| [RolesService](documentation/services/RolesService.md)                                             |
| [UsersService](documentation/services/UsersService.md)                                             |
| [AuthenticationAuthorizationService](documentation/services/AuthenticationAuthorizationService.md) |
| [TokenizationService](documentation/services/TokenizationService.md)                               |
| [NotificationsService](documentation/services/NotificationsService.md)                             |
| [JazzcashService](documentation/services/JazzcashService.md)                                       |
| [OceanPaymentService](documentation/services/OceanPaymentService.md)                               |

</details>

## Models

The SDK includes several models that represent the data structures used in API requests and responses. These models help in organizing and managing the data efficiently.

<details>
<summary>Below is a list of all available models with links to their detailed documentation:</summary>

| Name                                                                 | Description |
| :------------------------------------------------------------------- | :---------- |
| [RolesPutRequest](documentation/models/RolesPutRequest.md)           |             |
| [PostRequest](documentation/models/PostRequest.md)                   |             |
| [UsersPutRequest](documentation/models/UsersPutRequest.md)           |             |
| [LoginRequest](documentation/models/LoginRequest.md)                 |             |
| [RefreshTokenRequest](documentation/models/RefreshTokenRequest.md)   |             |
| [PayRequest](documentation/models/PayRequest.md)                     |             |
| [CreatePaymentRequest](documentation/models/CreatePaymentRequest.md) |             |

</details>
