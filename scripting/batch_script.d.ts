import {
    BatchScriptingContext$BatchScriptImportSession, ImportDataMap
} from "./types"

import {
    ScriptingServiceList
} from "./services"

export interface BatchScriptingContext {

    /**
     * Error messages that occurred during script processing
     */
    "errorMessages": Array<string>;

    /**
     * Import data that has been read
     */
    readonly "importData": ImportDataMap | null;

    /**
     * Contains information that can be used within the scripts of an import run
     */
    "importSession": BatchScriptingContext$BatchScriptImportSession;

    /**
     * Parameters for use in the script
     */
    "parameters": Map<string, object> | null;

    /**
     * Services
     */
    readonly "services": ScriptingServiceList | null;
}

/**
 * The action to execute in the batch process
 * 
 * @param {BatchScriptingContext} ctx - Import context
 * @return {boolean | Promise<boolean>} true if executed successfully, otherwise false
 */
type BatchScriptAction = (ctx: BatchScriptingContext) => boolean | Promise<boolean>;

/**
 * Executed after the import
 * 
 * @param {BatchScriptingContext} ctx - Import context
 */
type BatchScriptAfterbatch = (ctx: BatchScriptingContext) => void | Promise<void>;

/**
 * Defines whether the action should be executed
 * 
 * @param {BatchScriptingContext} ctx - Import context
 * @return {boolean | Promise<boolean>} true => execute the action, false => ignore the entry
 */
type BatchScriptGuard = (ctx: BatchScriptingContext) => boolean | Promise<boolean>;

export interface BatchScriptingContext {

    /**
     * Error messages that occurred during script processing
     */
    "errorMessages": Array<string>;

    /**
     * Import data that has been read
     */
    readonly "importData": ImportDataMap | null;

    /**
     * Contains information that can be used within the scripts of an import run
     */
    "importSession": BatchScriptingContext$BatchScriptImportSession;

    /**
     * Parameters for use in the script
     */
    "parameters": Map<string, object> | null;

    /**
     * Services
     */
    readonly "services": ScriptingServiceList | null;
}


/**
 * Actions within a batch process
 * 
 * @filename batch_script
 * @example
 * ```typescript
 * import batchAction from "batch_script";
 * 
 * batchAction.setGuard( (ctx) => {
 *     // Should the action be performed for the current import record?
 *     return true;
 * });
 * 
 * batchAction.setAction( (ctx) => {
 *     // Execute action for the current import record. true/false for success/failure.
 *     return true
 * });
 * 
 * batchAction.setAfterBatch( (ctx) => {
 *     // Action to be performed after an import block
 * });
 * ```
 */
export interface batchAction {

    /**
     * Setter for callback "action"
     * 
     * @param {BatchScriptAction} callback - Callback "action"
     */
    setAction(callback: BatchScriptAction): void | null;

    /**
     * Setter for callback "guard"
     * 
     * @param {BatchScriptGuard} callback - Callback "guard"
     */
    setGuard(callback: BatchScriptGuard): void | null;

    /**
     * Setter for callback "afterBatch"
     * 
     * @param {BatchScriptAfterbatch} callback - Callback "afterBatch"
     */
    setAfterBatch(callback: BatchScriptAfterbatch): void | null;
}
