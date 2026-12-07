# Module: work_item_split_gateway

## WorkflowScriptingContext

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_Map<string,object>_|availableInput|Available input data|No|
|[WorkflowInstanceDetails](types.md#workflowinstancedetails)|instanceDetails|Details of the current workflow instance|Yes|
|_Map<string,object>_|parameters|Parameters for use in the script|No|
|[ScriptingServiceList](services.md#scriptingservicelist)|services|Services|Yes|



## WorkItemSplitGatewayPrepare

Fills the variables for the C-Unit queries. Executed before "split"

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|


## WorkItemSplitGatewaySplit

Determines the identifier for selecting the next workflow element

_Return type:_ _string_

_The callback may be declared `async`; the returned promise is awaited before processing continues._

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkflowScriptingContext](#workflowscriptingcontext)|ctx|Workflow script context|Yes|

## Instance: workItem
### Description
Makes a decision on how to continue a workflow

### Methods

_**setPrepare**_

Setter for callback "prepare"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemSplitGatewayPrepare](#workitemsplitgatewayprepare)|callback|Callback "prepare"|Yes|


_**setSplit**_

Setter for callback "split"

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[WorkItemSplitGatewaySplit](#workitemsplitgatewaysplit)|callback|Callback "split"|Yes|

```
import workItem from "work_item_split_gateway";

workItem.setPrepare( (ctx) => {
    // Fill variables for c-unit queries. Executed before method “split”
});

workItem.setSplit( (ctx) => {
    // Determines the identifier for selecting the next workflow element
    return 'gateway-identifier';
});

```
