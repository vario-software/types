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
 * Fills the variables for the C-Unit queries. Executed before "split"
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 */
type WorkItemSplitGatewayPrepare = (ctx: WorkflowScriptingContext) => void | Promise<void>;

/**
 * Determines the identifier for selecting the next workflow element
 * 
 * @param {WorkflowScriptingContext} ctx - Workflow script context
 * @return {string | Promise<string>} Split-Gateway-Identifier
 */
type WorkItemSplitGatewaySplit = (ctx: WorkflowScriptingContext) => string | Promise<string>;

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
 * Makes a decision on how to continue a workflow
 * 
 * @filename work_item_split_gateway
 * @example
 * ```typescript
 * import workItem from "work_item_split_gateway";
 * 
 * workItem.setPrepare( (ctx) => {
 *     // Fill variables for c-unit queries. Executed before method “split”
 * });
 * 
 * workItem.setSplit( (ctx) => {
 *     // Determines the identifier for selecting the next workflow element
 *     return 'gateway-identifier';
 * });
 * ```
 */
export interface workItem {

    /**
     * Setter for callback "prepare"
     * 
     * @param {WorkItemSplitGatewayPrepare} callback - Callback "prepare"
     */
    setPrepare(callback: WorkItemSplitGatewayPrepare): void | null;

    /**
     * Setter for callback "split"
     * 
     * @param {WorkItemSplitGatewaySplit} callback - Callback "split"
     */
    setSplit(callback: WorkItemSplitGatewaySplit): void | null;
}
