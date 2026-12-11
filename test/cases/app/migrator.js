// FE-10965: return types of Migrator and BaseUrlCache (CronTask and Secret are not public)
const { Migrator } = require('@vario-software/vario-app-framework-backend/utils/migrator');
const { getApp } = require('@vario-software/vario-app-framework-backend/utils/context');

const migrator = new Migrator('example');

migrator.setMigration('eav', async methods =>
{
  /** @type {boolean} */
  const removed = await methods.removeDataFromEavGroup('group', ['attribute']);
  /** @type {boolean} */
  const deleted = await methods.deleteEavGroup('group');

  // @ts-expect-error returns no EAV group anymore
  (await methods.deleteEavGroup('group')).key;

  return { removed, deleted };
});

async function cache()
{
  const { baseUrlCache } = getApp();

  /** @type {string} */
  const baseUrl = await baseUrlCache.get('tenant');

  await baseUrlCache.set('tenant', baseUrl);
  await baseUrlCache.delete('tenant');

  // @ts-expect-error tenant is required
  await baseUrlCache.get();

  // @ts-expect-error tenant is required
  await baseUrlCache.set(baseUrl);
}

module.exports = cache;
