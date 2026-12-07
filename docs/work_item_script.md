# Module: work_item_script

## WorkflowScriptingContext

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_Map<string,object>_|availableInput|Available input data|No|
|[WorkflowInstanceDetails](types.md#workflowinstancedetails)|instanceDetails|Details of the current workflow instance|Yes|
|_Map<string,object>_|parameters|Parameters for use in the script|No|
|[ScriptingServiceList](services.md#scriptingservicelist)|services|Services|Yes|



## WorkItemScriptAction

Executes the desired actions of the workflow element

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|


## WorkItemScriptGuard

Defines whether the script method "action" should be executed

_Return type:_ _boolean_

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|


## WorkItemScriptPrepare

Fills the variables for the C-Unit queries. Executed before "guard" and "action"

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|

## Instance: workItem
### Description
Execution of actions within a workflow

### Methods

_**setPrepare**_

Setter for callback "prepare"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemScriptPrepare](#workitemscriptprepare)|callback|Callback "prepare"|Yes|


_**setGuard**_

Setter for callback "guard"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemScriptGuard](#workitemscriptguard)|callback|Callback "guard"|Yes|


_**setAction**_

Setter for callback "action"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemScriptAction](#workitemscriptaction)|callback|Callback "action"|Yes|

```
import workItem from "work_item_script";

workItem.setPrepare( (ctx) => {
    // Fill variables for c-unit queries. Executed before method “guard”
});

workItem.setGuard( (ctx) => {
    // Should "trigger" be executed?
    return true;
});

workItem.setAction( (ctx) => {
    // Action to be performed
});

```
