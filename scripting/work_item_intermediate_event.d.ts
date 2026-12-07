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
 * Defines whether the script method "trigger" should be executed
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 * @return {boolean | Promise<boolean>} Execute script method "trigger"?
 */
type WorkItemIntermediateEventGuard = (ctx: WorkflowScriptingContext) => boolean | Promise<boolean>;

/**
 * Fills the variables for the C-Unit queries. Executed before "guard"
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 */
type WorkItemIntermediateEventPrepare = (ctx: WorkflowScriptingContext) => void | Promise<void>;

/**
 * Triggered after the configured event has been received
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 */
type WorkItemIntermediateEventTrigger = (ctx: WorkflowScriptingContext) => void | Promise<void>;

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
 * Execution of actions after an event or an expired waiting time
 * 
 * @filename work_item_intermediate_event
 * @example
 * ```typescript
 * import workItem from "work_item_intermediate_event";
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
 * workItem.setTrigger( (ctx) => {
 *     // Action to be performed
 * });
 * ```
 */
export interface workItem {

    /**
     * Setter for callback "prepare"
     * 
     * @param {WorkItemIntermediateEventPrepare} callback - Callback "prepare"
     */
    setPrepare(callback: WorkItemIntermediateEventPrepare): void | null;

    /**
     * Setter for callback "guard"
     * 
     * @param {WorkItemIntermediateEventGuard} callback - Callback "guard"
     */
    setGuard(callback: WorkItemIntermediateEventGuard): void | null;

    /**
     * Setter for callback "trigger"
     * 
     * @param {WorkItemIntermediateEventTrigger} callback - Callback "trigger"
     */
    setTrigger(callback: WorkItemIntermediateEventTrigger): void | null;
}
