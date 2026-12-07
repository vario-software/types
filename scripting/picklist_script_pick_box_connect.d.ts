import {
    Long
} from "./base_types"

import {
    PickTrolley, Picklist
} from "./types"

import {
    ScriptingServiceList
} from "./services"

export interface PicklistScriptingContext {

    /**
     * Assignment of boxes (ID) to lines (ID)
     */
    "lineIdsWithBoxIds": Map<Long, Long> | null;

    /**
     * Parameters for use in the script
     */
    "parameters": Map<string, object> | null;

    /**
     * The processed pick trolley/consolidation location
     */
    readonly "pickTrolley": PickTrolley | null;

    /**
     * The processed picklist
     */
    readonly "picklist": Picklist | null;

    /**
     * Services
     */
    readonly "services": ScriptingServiceList | null;
}

/**
 * Processes the JSON data
 * 
 * @param {PicklistScriptingContext} ctx - Script context
 */
type PicklistScriptForExecutionProcess = (ctx: PicklistScriptingContext) => void | Promise<void>;

export interface PicklistScriptingContext {

    /**
     * Assignment of boxes (ID) to lines (ID)
     */
    "lineIdsWithBoxIds": Map<Long, Long> | null;

    /**
     * Parameters for use in the script
     */
    "parameters": Map<string, object> | null;

    /**
     * The processed pick trolley/consolidation location
     */
    readonly "pickTrolley": PickTrolley | null;

    /**
     * The processed picklist
     */
    readonly "picklist": Picklist | null;

    /**
     * Services
     */
    readonly "services": ScriptingServiceList | null;
}


/**
 * Distribution of picklist lines to pick boxes
 * 
 * @filename picklist_script_pick_box_connect
 * @example
 * ```typescript
 * import pickBoxConnector from "picklist_script_pick_box_connect";
 * 
 * pickBoxConnector.setProcess( (ctx) => {
 *     // Link picklist-lines to pick-trolley-boxes
 * });
 * ```
 */
export interface pickBoxConnector {

    /**
     * Setter for callback "process"
     * 
     * @param {PicklistScriptForExecutionProcess} callback - Callback "process"
     */
    setProcess(callback: PicklistScriptForExecutionProcess): void | null;
}
