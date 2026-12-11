// FE-10967: text enum module
const ErpApi = require('@vario-software/vario-app-framework-backend/api/ErpApi');

async function run()
{
  const { textenum } = ErpApi;

  const group = await textenum.setGroup({ key: 'example', label: 'Example', autoAppend: false, appendVisible: false });

  /** @type {string | undefined} */
  const groupId = group.id;

  const found = await textenum.get('example');
  // @ts-expect-error get may return undefined
  found.id;

  const entries = await textenum.getEnumsByGroup(group);
  const [{ entry: entryText }] = entries;
  /** @type {string} */
  const entry = entryText;
  // @ts-expect-error entries only have id and entry
  entries[0].label;

  const { data } = await textenum.getAllEnums({ groupId: group.id });
  /** @type {string} */
  const firstId = data[0].id;

  /** @type {boolean} */
  const removed = await textenum.removeEnums(group);

  // @ts-expect-error key is required
  await textenum.setGroup({ label: 'Example', autoAppend: false, appendVisible: false });

  // @ts-expect-error get needs a key
  await textenum.get();

  // setEnums sets groupKey itself, the caller does not pass it per entry
  await textenum.setEnums('example', [{ label: 'Entry A', visible: true, active: true }]);

  return { groupId, entry, firstId, removed };
}

module.exports = run;
