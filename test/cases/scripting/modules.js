// All script modules offered by the script editor
import appScript from 'app_scripting_proxy';
import batchAction from 'batch_script';
import outputFilter from 'output_filter_script';
import outputModule from 'output_module_script';
import pickBoxConnector from 'picklist_script_pick_box_connect';
import workItem from 'work_item_script';
import intermediateEvent from 'work_item_intermediate_event';
import splitGateway from 'work_item_split_gateway';

// Self check: an unknown module must be reported
// @ts-expect-error
import unknownModule from 'unknown_script';

export { appScript, outputFilter, outputModule, pickBoxConnector, workItem, intermediateEvent, splitGateway, unknownModule };

// Example from the batch_script documentation
batchAction.setGuard(ctx => ctx.importData !== null);

batchAction.setAction(ctx =>
{
  ctx.errorMessages.push('example');

  return true;
});
