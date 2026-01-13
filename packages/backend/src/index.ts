/*
 * Hi!
 *
 * Note that this is an EXAMPLE Backstage backend. Please check the README.
 *
 * Happy hacking!
 */

import { createBackend } from '@backstage/backend-defaults';
import { createRequire } from 'node:module';

const nodeRequire = createRequire(__filename);

const backend = createBackend();

backend.add(import('@backstage/plugin-app-backend'));
backend.add(import('@backstage/plugin-proxy-backend'));

// Scaffolder depends on `isolated-vm`, which is a native module and can fail to build/load
// depending on Node version and environment. Keep the portal usable even when scaffolder
// isn't available.
if (process.env.BACKSTAGE_ENABLE_SCAFFOLDER !== 'false') {
  try {
    nodeRequire('isolated-vm');

    // These are optional dependencies. If isolated-vm fails to build, Yarn may skip
    // installing them; avoid crashing the backend if that happens.
    nodeRequire.resolve('@backstage/plugin-scaffolder-backend');
    nodeRequire.resolve('@backstage/plugin-scaffolder-backend-module-github');
    nodeRequire.resolve(
      '@backstage/plugin-scaffolder-backend-module-notifications',
    );

    backend.add(import('@backstage/plugin-scaffolder-backend'));
    backend.add(import('@backstage/plugin-scaffolder-backend-module-github'));
    backend.add(
      import('@backstage/plugin-scaffolder-backend-module-notifications'),
    );
  } catch (error) {
    console.warn(
      '[scaffolder] Disabled because its optional dependencies failed to load. ' +
        'Use Node 22+ and ensure isolated-vm installs correctly.',
      error,
    );
  }
}

// techdocs plugin
backend.add(import('@backstage/plugin-techdocs-backend'));

// auth plugin
backend.add(import('@backstage/plugin-auth-backend'));
// See https://backstage.io/docs/backend-system/building-backends/migrating#the-auth-plugin
backend.add(import('@backstage/plugin-auth-backend-module-guest-provider'));
// See https://backstage.io/docs/auth/guest/provider

// catalog plugin
backend.add(import('@backstage/plugin-catalog-backend'));
backend.add(
  import('@backstage/plugin-catalog-backend-module-scaffolder-entity-model'),
);

// See https://backstage.io/docs/features/software-catalog/configuration#subscribing-to-catalog-errors
backend.add(import('@backstage/plugin-catalog-backend-module-logs'));

// permission plugin
backend.add(import('@backstage/plugin-permission-backend'));
// See https://backstage.io/docs/permissions/getting-started for how to create your own permission policy
backend.add(
  import('@backstage/plugin-permission-backend-module-allow-all-policy'),
);

// search plugin
backend.add(import('@backstage/plugin-search-backend'));

// search engine
// See https://backstage.io/docs/features/search/search-engines
backend.add(import('@backstage/plugin-search-backend-module-pg'));

// search collators
backend.add(import('@backstage/plugin-search-backend-module-catalog'));
backend.add(import('@backstage/plugin-search-backend-module-techdocs'));

// kubernetes plugin
backend.add(import('@backstage/plugin-kubernetes-backend'));

// notifications and signals plugins
backend.add(import('@backstage/plugin-notifications-backend'));
backend.add(import('@backstage/plugin-signals-backend'));

backend.start();
