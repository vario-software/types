import {
    WorkflowInstanceDetails
} from "./types"

import {
    ScriptingServiceList
} from "./services"

export interface WorkflowScriptingContext {

    /**
     * Available input data
     */
    "availableInput": Map<string, object> | null;

    /**
     * Details of the current workflow instance
     */
    readonly "instanceDetails": WorkflowInstanceDetails | null;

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
 * Executes the desired actions of the workflow element
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 */
type WorkItemScriptAction = (ctx: WorkflowScriptingContext) => void | Promise<void>;

/**
 * Defines whether the script method "action" should be executed
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 * @return {boolean | Promise<boolean>} Execute script method "action"?
 */
type WorkItemScriptGuard = (ctx: WorkflowScriptingContext) => boolean | Promise<boolean>;

/**
 * Fills the variables for the C-Unit queries. Executed before "guard" and "action"
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 */
type WorkItemScriptPrepare = (ctx: WorkflowScriptingContext) => void | Promise<void>;

export interface WorkflowScriptingContext {

    /**
     * Available input data
     */
    "availableInput": Map<string, object> | null;

    /**
     * Details of the current workflow instance
     */
    readonly "instanceDetails": WorkflowInstanceDetails | null;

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
 * Execution of actions within a workflow
 * 
 * @filename work_item_script
 * @example
 * ```typescript
 * import workItem from "work_item_script";
 * 
 * workItem.setPrepare( (ctx) => {
 *     // Fill variables for c-unit queries. Executed before method “guard”
 * });
 * 
 * workItem.setGuard( (ctx) => {
 *     // Should "trigger" be executed?
 *     return true;
 * });
 * 
 * workItem.setAction( (ctx) => {
 *     // Action to be performed
 * });
 * ```
 */
export interface workItem {

    /**
     * Setter for callback "prepare"
     * 
     * @param {WorkItemScriptPrepare} callback - Callback "prepare"
     */
    setPrepare(callback: WorkItemScriptPrepare): void | null;

    /**
     * Setter for callback "guard"
     * 
     * @param {WorkItemScriptGuard} callback - Callback "guard"
     */
    setGuard(callback: WorkItemScriptGuard): void | null;

    /**
     * Setter for callback "action"
     * 
     * @param {WorkItemScriptAction} callback - Callback "action"
     */
    setAction(callback: WorkItemScriptAction): void | null;
}
