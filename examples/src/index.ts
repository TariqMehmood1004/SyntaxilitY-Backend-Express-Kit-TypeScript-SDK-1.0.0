import { SyntaxilitYBackendExpressKit } from 'syntaxilitybackendexpresskit';

(async () => {
  const syntaxilitYBackendExpressKit = new SyntaxilitYBackendExpressKit({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await syntaxilitYBackendExpressKit.roles.get_();

  console.log(data);
})();
