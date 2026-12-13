import app from './app.js';
import { appConfig } from './src/config/app.config.js';

app.listen(appConfig.port, () => {
  console.log(`Server running at http://localhost:${appConfig.port}`);
});
