import { createApp } from './app';
import { loadServerConfig } from './config';

const config = loadServerConfig();
const app = createApp({ serveStaticDist: config.isProduction });

app.listen(config.port, '0.0.0.0', () => {
  console.log(
    `[MORPH AI Server] Listening on http://localhost:${config.port} (${config.isProduction ? 'production' : 'development'})`
  );
});
