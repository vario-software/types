# Module: picklist_script_pick_box_connect

## PicklistScriptingContext

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Map<[Long](types.md#long),[Long](types.md#long)>|lineIdsWithBoxIds|Assignment of boxes (ID) to lines (ID)|No|
|_Map<string,object>_|parameters|Parameters for use in the script|No|
|[PickTrolley](types.md#picktrolley)|pickTrolley|The processed pick trolley/consolidation location|Yes|
|[Picklist](types.md#picklist)|picklist|The processed picklist|Yes|
|[ScriptingServiceList](services.md#scriptingservicelist)|services|Services|Yes|



## PicklistScriptForExecutionProcess

Processes the JSON data

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[PicklistScriptingContext](#picklistscriptingcontext)|ctx|Script context|Yes|

## Instance: pickBoxConnector
### Description
Distribution of picklist lines to pick boxes

### Methods

_**setProcess**_

Setter for callback "process"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[PicklistScriptForExecutionProcess](#picklistscriptforexecutionprocess)|callback|Callback "process"|Yes|

```
import pickBoxConnector from "picklist_script_pick_box_connect";

pickBoxConnector.setProcess( (ctx) => {
    // Link picklist-lines to pick-trolley-boxes
});

```
