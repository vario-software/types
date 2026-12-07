# Module: output_filter_script

## TaskOutputFilterContext

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[TaskOutputFilterData](types.md#taskoutputfilterdata)|data|Filter data.|No|
|_Map<string,object>_|parameters|Parameters for use in the script|No|
|[ScriptingServiceList](services.md#scriptingservicelist)|services|Services|Yes|



## OutputFilterScriptShouldprocess

Processes the JSON data

_Return type:_ _object_

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[TaskOutputFilterContext](#taskoutputfiltercontext)|ctx|Script context|Yes|

## Instance: outputFilter
### Description
Decides whether an output should be executed

### Methods

_**setShouldProcess**_

Setter for callback "shouldProcess"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[OutputFilterScriptShouldprocess](#outputfilterscriptshouldprocess)|callback|Callback "shouldProcess"|Yes|

```
import outputFilter from "output_filter_script";

outputFilter.setShouldProcess( (ctx) => {
    // Should the filter be processed?
    return true;
});

```
