import {
    ScriptingServiceList
} from "./services"

export interface AppScriptingProxyScriptingContext {

    /**
     * The JSON data to process
     */
    readonly "jsonData": string | null;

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
 * @param {AppScriptingProxyScriptingContext} ctx - Script context
 * @param {object} jsonObj - JSON object
 * @return {object | Promise<object>} The possibly modified JSON object
 */
type AppScriptForExecutionProcess = (ctx: AppScriptingProxyScriptingContext, jsonObj: object) => object | Promise<object>;

export interface AppScriptingProxyScriptingContext {

    /**
     * The JSON data to process
     */
    readonly "jsonData": string | null;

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
 * Manipulation of a JSON object or execution of actions by an app
 * 
 * @filename app_scripting_proxy
 * @example
 * ```typescript
 * import appScript from "app_scripting_proxy";
 * 
 * appScript.setProcess( (ctx, jsonObj) => {
 *     // Perform actions and return the manipulated json, if applicable
 *     return jsonObj;
 * });
 * ```
 */
export interface appScript {

    /**
     * Setter for callback "process"
     * 
     * @param {AppScriptForExecutionProcess} callback - Callback "process"
     */
    setProcess(callback: AppScriptForExecutionProcess): void | null;
}
