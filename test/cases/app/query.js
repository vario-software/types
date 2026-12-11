// FE-10962: query option on every call path, params only deprecated
const ErpApi = require('@vario-software/vario-app-framework-backend/api/ErpApi');
const { getApp } = require('@vario-software/vario-app-framework-backend/utils/context');

async function run()
{
  const { erp } = getApp();

  // Single value and list, key is string[] in the schema
  await ErpApi.fetch('/cmn/parameters/', { query: { key: 'wms.parameter' } });
  await erp.fetch('/cmn/parameters/', { query: { key: 'wms.parameter' } });
  await erp.fetch('/cmn/parameters/', { query: { key: ['wms.parameter', 'other'] } });
  await erp.fetch('/cmn/parameters/', { method: 'GET', query: { key: 'wms.parameter' } });

  // Helpers and constructor accept query as well
  await erp.getResponseStream('/cmn/parameters/', { query: { key: 'wms.parameter' } });
  await erp.gateway('/cmn/parameters/', { query: { key: 'wms.parameter' } });
  await erp.redirectRequest('/cmn/parameters/', { query: { key: 'wms.parameter' } });
  const request = new ErpApi('/cmn/parameters/', { query: { key: 'wms.parameter' } });

  // params stays allowed for existing callers
  await erp.fetch('/cmn/parameters/', { params: { key: ['wms.parameter'] } });

  // @ts-expect-error unknown query parameter
  await erp.fetch('/cmn/parameters/', { query: { unknownParameter: 'x' } });

  // @ts-expect-error wrong value type
  await erp.fetch('/cmn/parameters/', { query: { key: 1 } });

  // @ts-expect-error unknown query parameter on helpers too
  await erp.getResponseStream('/cmn/parameters/', { query: { unknownParameter: 'x' } });

  return request;
}

module.exports = run;
