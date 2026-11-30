import { config } from './config.js';
import { store } from './store/index.js';
import { createApp } from './app.js';
import { seedStore, DEMO_ACCOUNTS } from './store/seed.js';

await store.initialize();

const seededDemo = config.seedDemo && await store.isEmpty();
if (seededDemo) {
  await seedStore(store);
  console.log(`✓ Base de démonstration créée (${store.kind}).`);
}

createApp().listen(config.port, '0.0.0.0', () => {
  console.log(`TRANSTU API  →  http://localhost:${config.port}/api`);
  if (seededDemo) {
    console.log(`  client   : ${DEMO_ACCOUNTS.client.email} / ${DEMO_ACCOUNTS.client.password}`);
    console.log(`  chauffeur: ${DEMO_ACCOUNTS.driver1.email} / ${DEMO_ACCOUNTS.driver1.password}`);
  }
});
