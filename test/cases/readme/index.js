// Minimal example from the readme: only the documented jsconfig and one typed call
const ErpApi = require('@vario-software/vario-app-framework-backend/api/ErpApi');

async function run()
{
  const { data } = await ErpApi.fetch('/erp/articles/:id', { pathParams: { id: 1 } });

  return data;
}

module.exports = run;
