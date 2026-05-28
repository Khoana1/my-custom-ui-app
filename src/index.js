import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
const resolver = new Resolver();

resolver.define('fetchLabels', async (req) => {
  const appVersion = process.env.APP_VERSION || 'unknown';
  const apiDebugMode = process.env.API_DEBUG_MODE;

  console.log(`[Request Received] App Version: ${appVersion}`);

  if (apiDebugMode === 'true') {
    console.log('[Request Payload Detail]:', JSON.stringify(req));
  } else {
    console.log(`[Request Summary]: Function called: ${req.context.localId || 'fetchLabels'}`);
  }

  const key = req.context.extension.issue.key;

  const res = await api.asUser().requestJira(route`/rest/api/3/issue/${key}?fields=labels`);

  const data = await res.json();

  const label = data.fields.labels;
  if (label == undefined) {
    console.warn(`${key}: Failed to find labels`);
    return [];
  }

  return label;
});

export const handler = resolver.getDefinitions();
