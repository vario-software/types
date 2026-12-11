import type { TypedApiStatic } from '../Api';
import type { components } from '../../schema/erp';

// Not part of the public ERP schema, so declared here (same shape as common-api-AppMigration)
export type MigrationRecord = {
  appIdentifier: string;
  readonly custom?: Record<string, never>;
  executedAt: string;
  id?: string;
  identifier: string;
  info?: components["schemas"]["core-api-MetaInfo"];
  note?: string;
  version?: string;
};

export declare class Migration
{
  constructor(ApiAdapter: TypedApiStatic);

  get(identifier: string): Promise<MigrationRecord | undefined>;
  getAll(options: { offset?: number; limit?: number; identifier?: string }): Promise<{
    data: MigrationRecord[];
    moreElements?: string;
    nextOffset?: string;
  }>;
  getNote(key: string): Promise<unknown>;
  set(identifier: string, note?: string | null): Promise<MigrationRecord>;
  delete(id: string): Promise<unknown>;
}
