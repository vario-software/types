import {
    TaskOutputFilterData
} from "./types"

import {
    ScriptingServiceList
} from "./services"

export interface TaskOutputFilterContext {

    /**
     * Filter data.
     */
    "data": TaskOutputFilterData | null;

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
 * Processes the JSON data
 * 
 * @param {TaskOutputFilterContext} ctx - Script context
 * @return {object | Promise<object>} The possibly modified JSON object
 */
type OutputFilterScriptShouldprocess = (ctx: TaskOutputFilterContext) => object | Promise<object>;

export interface TaskOutputFilterContext {

    /**
     * Filter data.
     */
    "data": TaskOutputFilterData | null;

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
 * Decides whether an output should be executed
 * 
 * @filename output_filter_script
 * @example
 * ```typescript
 * import outputFilter from "output_filter_script";
 * 
 * outputFilter.setShouldProcess( (ctx) => {
 *     // Should the filter be processed?
 *     return true;
 * });
 * ```
 */
export interface outputFilter {

    /**
     * Setter for callback "shouldProcess"
     * 
     * @param {OutputFilterScriptShouldprocess} callback - Callback "shouldProcess"
     */
    setShouldProcess(callback: OutputFilterScriptShouldprocess): void | null;
}
