// Typed responses: data must not fall back to any (ambient imports, schema paths)
const { Readable } = require('stream');
const ErpApi = require('@vario-software/vario-app-framework-backend/api/ErpApi');
const { getApp } = require('@vario-software/vario-app-framework-backend/utils/context');

async function run()
{
  const { data } = await ErpApi.fetch('/erp/articles/:id', { pathParams: { id: 1 } });
  // @ts-expect-error unknown field must fail, otherwise data is any
  data.fieldThatDoesNotExist;

  const { data: appData } = await getApp().erp.fetch('/erp/articles/:id', { pathParams: { id: 1 } });
  // @ts-expect-error unknown field must fail, otherwise data is any
  appData.fieldThatDoesNotExist;

  const { erp } = getApp();

  // PATCH with a partial body, nested objects partial as well
  const { data: account } = await erp.fetch('/erp/accounts/:id', {
    method: 'PATCH',
    pathParams: { id: 1 },
    body: { note: 'Note', address: { city: 'Bonn' } },
  });
  // @ts-expect-error unknown field must fail, otherwise data is any
  account.fieldThatDoesNotExist;

  // @ts-expect-error unknown body field
  await erp.fetch('/erp/accounts/:id', { method: 'PATCH', pathParams: { id: 1 }, body: { fieldThatDoesNotExist: 1 } });

  // @ts-expect-error unknown body field on a path with only PATCH
  await erp.fetch('/cmn/category/:categoryId', { method: 'PATCH', pathParams: { categoryId: 1 }, body: { fieldThatDoesNotExist: 1 } });

  // @ts-expect-error wrong body value type
  await erp.fetch('/erp/accounts/:id', { method: 'PATCH', pathParams: { id: 1 }, body: { note: 1 } });

  // null clears a field, list entries are partial with id, lists of values are replaced
  await erp.fetch('/erp/accounts/:id', {
    method: 'PATCH',
    pathParams: { id: 1 },
    body: { note: null, addresses: [{ id: '1', city: 'Bonn' }], types: ['CUSTOMER'] },
  });

  // @ts-expect-error list entry without id is dropped by the ERP
  await erp.fetch('/erp/accounts/:id', { method: 'PATCH', pathParams: { id: 1 }, body: { addresses: [{ city: 'Bonn' }] } });

  // @ts-expect-error PUT needs the complete body, the partial PATCH body must not be accepted
  await erp.fetch('/erp/accounts/:id', { method: 'PUT', pathParams: { id: 1 }, body: { note: 'Note' } });

  // Empty response body is null
  const { data: importRun } = await erp.fetch('/cmn/data-import/runs/multi-part/:id/run', { method: 'PUT', pathParams: { id: 1 } });
  /** @type {null} */
  const empty = importRun;
  // @ts-expect-error null has no fields, otherwise data is any
  importRun.fieldThatDoesNotExist;

  // Text response is a string
  const { data: dotFile } = await erp.fetch('/erp/document-types/:id/dot-file', { pathParams: { id: 1 } });
  /** @type {string} */
  const text = dotFile;
  // @ts-expect-error unknown field must fail, otherwise data is any
  dotFile.fieldThatDoesNotExist;

  // Upload as stream or as function creating the stream for every attempt
  await erp.fetch('/dms/resources/:id/file', { method: 'POST', pathParams: { id: 1 }, formData: Readable.from(['file']) });
  await erp.fetch('/dms/resources/:id/file', { method: 'POST', pathParams: { id: 1 }, formData: () => Readable.from(['file']) });
  await erp.fetch('/dms/resources/:id/file', { method: 'POST', pathParams: { id: 1 }, inputStream: Readable.from(['file']) });

  // @ts-expect-error formData must be a stream
  await erp.fetch('/dms/resources/:id/file', { method: 'POST', pathParams: { id: 1 }, formData: 'file' });

  return { empty, text };
}

module.exports = run;
