# Module: work_item_intermediate_event

## WorkflowScriptingContext

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_Map<string,object>_|availableInput|Available input data|No|
|[WorkflowInstanceDetails](types.md#workflowinstancedetails)|instanceDetails|Details of the current workflow instance|Yes|
|_Map<string,object>_|parameters|Parameters for use in the script|No|
|[ScriptingServiceList](services.md#scriptingservicelist)|services|Services|Yes|



## WorkItemIntermediateEventGuard

Defines whether the script method "trigger" should be executed

_Return type:_ _boolean_

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|


## WorkItemIntermediateEventPrepare

Fills the variables for the C-Unit queries. Executed before "guard"

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|


## WorkItemIntermediateEventTrigger

Triggered after the configured event has been received

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|

## Instance: workItem
### Description
Execution of actions after an event or an expired waiting time

### Methods

_**setPrepare**_

Setter for callback "prepare"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemIntermediateEventPrepare](#workitemintermediateeventprepare)|callback|Callback "prepare"|Yes|


_**setGuard**_

Setter for callback "guard"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemIntermediateEventGuard](#workitemintermediateeventguard)|callback|Callback "guard"|Yes|


_**setTrigger**_

Setter for callback "trigger"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemIntermediateEventTrigger](#workitemintermediateeventtrigger)|callback|Callback "trigger"|Yes|

```
import workItem from "work_item_intermediate_event";

workItem.setPrepare( (ctx) => {
    // Fill variables for c-unit queries. Executed before method “guard”
});

workItem.setGuard( (ctx) => {
    // Should "trigger" be executed?
    return true;
});

workItem.setTrigger( (ctx) => {
    // Action to be performed
});

```
