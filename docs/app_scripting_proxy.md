# Module: app_scripting_proxy

## AppScriptingProxyScriptingContext

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|jsonData|The JSON data to process|Yes|
|_Map<string,object>_|parameters|Parameters for use in the script|No|
|[ScriptingServiceList](services.md#scriptingservicelist)|services|Services|Yes|



## AppScriptForExecutionProcess

Processes the JSON data

_Return type:_ _object_

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AppScriptingProxyScriptingContext](#appscriptingproxyscriptingcontext)|ctx|Script context|Yes|
|_object_|jsonObj|JSON object|Yes|

## Instance: appScript
### Description
Manipulation of a JSON object or execution of actions by an app

### Methods

_**setProcess**_

Setter for callback "process"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AppScriptForExecutionProcess](#appscriptforexecutionprocess)|callback|Callback "process"|Yes|

```
import appScript from "app_scripting_proxy";

appScript.setProcess( (ctx, jsonObj) => {
    // Perform actions and return the manipulated json, if applicable
    return jsonObj;
});

```
