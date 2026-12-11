// All public module paths from index.d.ts, each with and without .js
const ErpApi = require('@vario-software/vario-app-framework-backend/api/ErpApi');
const ErpApiJs = require('@vario-software/vario-app-framework-backend/api/ErpApi.js');
const context = require('@vario-software/vario-app-framework-backend/utils/context');
const contextJs = require('@vario-software/vario-app-framework-backend/utils/context.js');
const VarioCloudApp = require('@vario-software/vario-app-framework-backend/app');
const VarioCloudAppJs = require('@vario-software/vario-app-framework-backend/app.js');
const httpError = require('@vario-software/vario-app-framework-backend/utils/httpError');
const httpErrorJs = require('@vario-software/vario-app-framework-backend/utils/httpError.js');
const migrator = require('@vario-software/vario-app-framework-backend/utils/migrator');
const migratorJs = require('@vario-software/vario-app-framework-backend/utils/migrator.js');
const permission = require('@vario-software/vario-app-framework-backend/utils/permission');
const permissionJs = require('@vario-software/vario-app-framework-backend/utils/permission.js');
const licenses = require('@vario-software/vario-app-framework-backend/utils/licenses');
const licensesJs = require('@vario-software/vario-app-framework-backend/utils/licenses.js');
const promiseSingletonMap = require('@vario-software/vario-app-framework-backend/utils/promiseSingletonMap');
const promiseSingletonMapJs = require('@vario-software/vario-app-framework-backend/utils/promiseSingletonMap.js');
const token = require('@vario-software/vario-app-framework-backend/utils/token');
const tokenJs = require('@vario-software/vario-app-framework-backend/utils/token.js');
const logger = require('@vario-software/vario-app-framework-backend/utils/logger');
const loggerJs = require('@vario-software/vario-app-framework-backend/utils/logger.js');
const keycloak = require('@vario-software/vario-app-framework-backend/utils/keycloak');
const keycloakJs = require('@vario-software/vario-app-framework-backend/utils/keycloak.js');
const runAsAppUser = require('@vario-software/vario-app-framework-backend/setup/runAsAppUser');
const runAsAppUserJs = require('@vario-software/vario-app-framework-backend/setup/runAsAppUser.js');
const streamResponse = require('@vario-software/vario-app-framework-backend/api/helpers/streamResponse');
const streamResponseJs = require('@vario-software/vario-app-framework-backend/api/helpers/streamResponse.js');

// Self check: an unknown path must be reported
// @ts-expect-error
const unknownModule = require('@vario-software/vario-app-framework-backend/does/not/exist');

// Subpaths from "exports" in package.json
/** @typedef {import('@vario-software/types/app/Api').ErpFetchResponse<unknown>} ExportApp */
/** @typedef {import('@vario-software/types/app/modules/TextEnum').TextEnum} ExportAppModule */
/** @typedef {import('@vario-software/types/schema/erp').paths} ExportSchema */
/** @typedef {import('@vario-software/types/scripting/base_types').Long} ExportScripting */

module.exports = {
  ErpApi,
  ErpApiJs,
  context,
  contextJs,
  VarioCloudApp,
  VarioCloudAppJs,
  httpError,
  httpErrorJs,
  migrator,
  migratorJs,
  permission,
  permissionJs,
  licenses,
  licensesJs,
  promiseSingletonMap,
  promiseSingletonMapJs,
  token,
  tokenJs,
  logger,
  loggerJs,
  keycloak,
  keycloakJs,
  runAsAppUser,
  runAsAppUserJs,
  streamResponse,
  streamResponseJs,
  unknownModule,
};
