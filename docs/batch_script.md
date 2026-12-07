# Module: batch_script

## BatchScriptingContext

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_Array<string>_|errorMessages|Error messages that occurred during script processing|No|
|[ImportDataMap](types.md#importdatamap)|importData|Import data that has been read|Yes|
|[BatchScriptingContext$BatchScriptImportSession](types.md#batchscriptingcontextbatchscriptimportsession)|importSession|Contains information that can be used within the scripts of an import run|No|
|_Map<string,object>_|parameters|Parameters for use in the script|No|
|[ScriptingServiceList](services.md#scriptingservicelist)|services|Services|Yes|



## BatchScriptAction

The action to execute in the batch process

_Return type:_ _boolean_

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BatchScriptingContext](#batchscriptingcontext)|ctx|Import context|Yes|


## BatchScriptAfterbatch

Executed after the import

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BatchScriptingContext](#batchscriptingcontext)|ctx|Import context|Yes|


## BatchScriptGuard

Defines whether the action should be executed

_Return type:_ _boolean_

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BatchScriptingContext](#batchscriptingcontext)|ctx|Import context|Yes|

## Instance: batchAction
### Description
Actions within a batch process

### Methods

_**setAction**_

Setter for callback "action"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BatchScriptAction](#batchscriptaction)|callback|Callback "action"|Yes|


_**setGuard**_

Setter for callback "guard"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BatchScriptGuard](#batchscriptguard)|callback|Callback "guard"|Yes|


_**setAfterBatch**_

Setter for callback "afterBatch"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BatchScriptAfterbatch](#batchscriptafterbatch)|callback|Callback "afterBatch"|Yes|

```
import batchAction from "batch_script";

batchAction.setGuard( (ctx) => {
    // Should the action be performed for the current import record?
    return true;
});

batchAction.setAction( (ctx) => {
    // Execute action for the current import record. true/false for success/failure.
    return true
});

batchAction.setAfterBatch( (ctx) => {
    // Action to be performed after an import block
});

```
