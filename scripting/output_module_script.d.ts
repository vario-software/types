import {
    EOutputType, OutputModuleScriptingResponse
} from "./types"

import {
    ScriptingServiceList
} from "./services"

export interface OutputModuleScriptingContext {

    /**
     * Dataprovider values keyed by name
     */
    readonly "dataprovider": Map<string, string> | null;

    /**
     * Requested output type for this session
     */
    readonly "outputType": EOutputType | null;

    /**
     * Parameters for use in the script
     */
    "parameters": Map<string, object> | null;

    /**
     * Response used by the script to override the resolved output behaviour
     */
    "response": OutputModuleScriptingResponse | null;

    /**
     * Services
     */
    readonly "services": ScriptingServiceList | null;
}

/**
 * Executed before printing
 * 
 * @param {OutputModuleScriptingContext} ctx - Script context
 * @return {boolean | Promise<boolean>} true = create output, false = abort output
 */
type OutputModuleScriptBeforeprint = (ctx: OutputModuleScriptingContext) => boolean | Promise<boolean>;

export interface OutputModuleScriptingContext {

    /**
     * Dataprovider values keyed by name
     */
    readonly "dataprovider": Map<string, string> | null;

    /**
     * Requested output type for this session
     */
    readonly "outputType": EOutputType | null;

    /**
     * Parameters for use in the script
     */
    "parameters": Map<string, object> | null;

    /**
     * Response used by the script to override the resolved output behaviour
     */
    "response": OutputModuleScriptingResponse | null;

    /**
     * Services
     */
    readonly "services": ScriptingServiceList | null;
}


/**
 * Script executed before printing
 * 
 * @filename output_module_script
 * @example
 * ```typescript
 * import outputModuleScript from "output_module_script";
 * 
 * outputModuleScript.setBeforePrint( (ctx) => {
 *     // ctx.dataprovider dataprovider values keyed by name, e.g. ctx.dataprovider.documentId
 *     // ctx.response contains fields for overriding the session
 *     // return false to abort the output
 *     return true;
 * });
 * ```
 */
export interface outputModuleScript {

    /**
     * Setter for callback "beforePrint"
     * 
     * @param {OutputModuleScriptBeforeprint} callback - Callback "beforePrint"
     */
    setBeforePrint(callback: OutputModuleScriptBeforeprint): void | null;
}
