import { terminate } from '@lvce-editor/viewlet-registry'
import * as AppendStoredEventForTest from '../AppendStoredEventForTest/AppendStoredEventForTest.ts'
import * as AppendStoredImageAttachmentForTest from '../AppendStoredImageAttachmentForTest/AppendStoredImageAttachmentForTest.ts'
import * as AppendStoredRemovedImageAttachmentForTest from '../AppendStoredRemovedImageAttachmentForTest/AppendStoredRemovedImageAttachmentForTest.ts'
import * as Create from '../Create/Create.ts'
import { diff2 } from '../Diff2/Diff2.ts'
import * as FocusFirst from '../FocusFirst/FocusFirst.ts'
import * as FocusLast from '../FocusLast/FocusLast.ts'
import * as FocusNext from '../FocusNext/FocusNext.ts'
import * as FocusPrevious from '../FocusPrevious/FocusPrevious.ts'
import { getKeyBindings } from '../GetKeyBindings/GetKeyBindings.ts'
import { getMenuEntries2 } from '../GetMenuEntries2/GetMenuEntries2.ts'
import { getMenuIds } from '../GetMenuIds/GetMenuIds.ts'
import { getPayload } from '../GetPayload/GetPayload.ts'
import { getResponse } from '../GetResponse/GetResponse.ts'
import * as HandleClickRefresh from '../HandleClickRefresh/HandleClickRefresh.ts'
import * as HandleCloseDetails from '../HandleCloseDetails/HandleCloseDetails.ts'
import * as HandleDetailsContextMenu from '../HandleDetailsContextMenu/HandleDetailsContextMenu.ts'
import * as HandleDetailsTopContextMenu from '../HandleDetailsTopContextMenu/HandleDetailsTopContextMenu.ts'
import * as HandleDetailTab from '../HandleDetailTab/HandleDetailTab.ts'
import * as HandleEscape from '../HandleEscape/HandleEscape.ts'
import * as HandleEventCategoryFilter from '../HandleEventCategoryFilter/HandleEventCategoryFilter.ts'
import { handleEventRowClick } from '../HandleEventRowClick/HandleEventRowClick.ts'
import * as HandleEventRowClickAt from '../HandleEventRowClickAt/HandleEventRowClickAt.ts'
import * as HandleHeaderContextMenu from '../HandleHeaderContextMenu/HandleHeaderContextMenu.ts'
import * as HandleInput from '../HandleInput/HandleInput.ts'
import { handleMessagePort } from '../HandleMessagePort/HandleMessagePort.ts'
import * as HandlePreviewTextPointerDown from '../HandlePreviewTextPointerDown/HandlePreviewTextPointerDown.ts'
import * as HandlePreviewTextScrollBarPointerDown from '../HandlePreviewTextScrollBarPointerDown/HandlePreviewTextScrollBarPointerDown.ts'
import * as HandlePreviewTextScrollBarPointerMove from '../HandlePreviewTextScrollBarPointerMove/HandlePreviewTextScrollBarPointerMove.ts'
import * as HandlePreviewTextScrollBarPointerUp from '../HandlePreviewTextScrollBarPointerUp/HandlePreviewTextScrollBarPointerUp.ts'
import * as HandlePreviewTextWheel from '../HandlePreviewTextWheel/HandlePreviewTextWheel.ts'
import * as HandleRootContextMenu from '../HandleRootContextMenu/HandleRootContextMenu.ts'
import * as HandleSashPointerDown from '../HandleSashPointerDown/HandleSashPointerDown.ts'
import * as HandleSashPointerMove from '../HandleSashPointerMove/HandleSashPointerMove.ts'
import * as HandleSashPointerUp from '../HandleSashPointerUp/HandleSashPointerUp.ts'
import * as HandleTableBodyContextMenu from '../HandleTableBodyContextMenu/HandleTableBodyContextMenu.ts'
import * as HandleTableFocus from '../HandleTableFocus/HandleTableFocus.ts'
import * as HandleTableHeaderClick from '../HandleTableHeaderClick/HandleTableHeaderClick.ts'
import * as HandleTableResizerPointerDown from '../HandleTableResizerPointerDown/HandleTableResizerPointerDown.ts'
import * as HandleTableResizerPointerMove from '../HandleTableResizerPointerMove/HandleTableResizerPointerMove.ts'
import * as HandleTableResizerPointerUp from '../HandleTableResizerPointerUp/HandleTableResizerPointerUp.ts'
import * as HandleTableRowCopy from '../HandleTableRowCopy/HandleTableRowCopy.ts'
import * as HandleTableRowCopyAsFetch from '../HandleTableRowCopyAsFetch/HandleTableRowCopyAsFetch.ts'
import * as HandleTableRowDoubleClick from '../HandleTableRowDoubleClick/HandleTableRowDoubleClick.ts'
import * as HandleTableRowOpenInNewTab from '../HandleTableRowOpenInNewTab/HandleTableRowOpenInNewTab.ts'
import * as HandleTableScrollBarPointerDown from '../HandleTableScrollBarPointerDown/HandleTableScrollBarPointerDown.ts'
import * as HandleTableScrollBarPointerMove from '../HandleTableScrollBarPointerMove/HandleTableScrollBarPointerMove.ts'
import * as HandleTableScrollBarPointerUp from '../HandleTableScrollBarPointerUp/HandleTableScrollBarPointerUp.ts'
import * as HandleTableWheel from '../HandleTableWheel/HandleTableWheel.ts'
import * as HandleTimelineContextMenu from '../HandleTimelineContextMenu/HandleTimelineContextMenu.ts'
import * as HandleTimelineDoubleClick from '../HandleTimelineDoubleClick/HandleTimelineDoubleClick.ts'
import * as HandleTimelineEndSeconds from '../HandleTimelineEndSeconds/HandleTimelineEndSeconds.ts'
import * as HandleTimelinePointerDown from '../HandleTimelinePointerDown/HandleTimelinePointerDown.ts'
import * as HandleTimelinePointerLeave from '../HandleTimelinePointerLeave/HandleTimelinePointerLeave.ts'
import * as HandleTimelinePointerMove from '../HandleTimelinePointerMove/HandleTimelinePointerMove.ts'
import * as HandleTimelinePointerUp from '../HandleTimelinePointerUp/HandleTimelinePointerUp.ts'
import * as HandleTimelineRangePreset from '../HandleTimelineRangePreset/HandleTimelineRangePreset.ts'
import * as HandleTimelineStartSeconds from '../HandleTimelineStartSeconds/HandleTimelineStartSeconds.ts'
import * as HandleUseDevtoolsLayout from '../HandleUseDevtoolsLayout/HandleUseDevtoolsLayout.ts'
import * as HandleVisibilityToggles from '../HandleVisibilityToggles/HandleVisibilityToggles.ts'
import * as LoadContent from '../LoadContent/LoadContent.ts'
import * as Refresh from '../Refresh/Refresh.ts'
import { render2 } from '../Render2/Render2.ts'
import { renderEventListeners } from '../RenderEventListeners/RenderEventListeners.ts'
import * as Rerender from '../Rerender/Rerender.ts'
import * as ResetTableColumns from '../ResetTableColumns/ResetTableColumns.ts'
import * as Resize from '../Resize/Resize.ts'
import { saveState } from '../SaveState/SaveState.ts'
import * as SelectCurrent from '../SelectCurrent/SelectCurrent.ts'
import * as SetEvents from '../SetEvents/SetEvents.ts'
import * as SetSessionId from '../SetSessionId/SetSessionId.ts'
import { shouldHavePayload } from '../ShowHavePayload/ShouldHavePayload.ts'
import { getCommandIds, wrapCommand, wrapGetter } from '../State/ChatDebugViewStates.ts'
import * as ToggleTableColumnVisibility from '../ToggleTableColumnVisibility/ToggleTableColumnVisibility.ts'

const handleDirectMessagePort = (port: MessagePort, setAsRendererProcess?: boolean): Promise<void> =>
  handleMessagePort(port, commandMap, setAsRendererProcess)

export const commandMap: Readonly<Record<string, (...args: readonly never[]) => unknown>> = {
  'ChatDebug.appendStoredEventForTest': wrapCommand(AppendStoredEventForTest.appendStoredEventForTest),
  'ChatDebug.appendStoredImageAttachmentForTest': wrapCommand(AppendStoredImageAttachmentForTest.appendStoredImageAttachmentForTest),
  'ChatDebug.appendStoredRemovedImageAttachmentForTest': wrapCommand(
    AppendStoredRemovedImageAttachmentForTest.appendStoredRemovedImageAttachmentForTest,
  ),
  'ChatDebug.create': Create.create,
  'ChatDebug.diff2': diff2,
  'ChatDebug.focusFirst': wrapCommand(FocusFirst.focusFirst),
  'ChatDebug.focusLast': wrapCommand(FocusLast.focusLast),
  'ChatDebug.focusNext': wrapCommand(FocusNext.focusNext),
  'ChatDebug.focusPrevious': wrapCommand(FocusPrevious.focusPrevious),
  'ChatDebug.getCommandIds': getCommandIds,
  'ChatDebug.getKeyBindings': getKeyBindings,
  'ChatDebug.getMenuEntries': wrapGetter(getMenuEntries2),
  'ChatDebug.getMenuIds': getMenuIds,
  'ChatDebug.getPayload': wrapGetter(getPayload),
  'ChatDebug.getResponse': wrapGetter(getResponse),
  'ChatDebug.handleClickRefresh': wrapCommand(HandleClickRefresh.handleClickRefresh),
  'ChatDebug.handleCloseDetails': wrapCommand(HandleCloseDetails.handleCloseDetails),
  'ChatDebug.handleDetailsContextMenu': wrapCommand(HandleDetailsContextMenu.handleDetailsContextMenu),
  'ChatDebug.handleDetailsTopContextMenu': wrapCommand(HandleDetailsTopContextMenu.handleDetailsTopContextMenu),
  'ChatDebug.handleDetailTabsFocus': wrapCommand(HandleDetailTab.handleDetailTabsFocus),
  'ChatDebug.handleEscape': wrapCommand(HandleEscape.handleEscape),
  'ChatDebug.handleEventCategoryFilter': wrapCommand(HandleEventCategoryFilter.handleEventCategoryFilter),
  'ChatDebug.handleEventRowClick': wrapCommand(handleEventRowClick),
  'ChatDebug.handleEventRowClickAt': wrapCommand(HandleEventRowClickAt.handleEventRowClickAt),
  'ChatDebug.handleHeaderContextMenu': wrapCommand(HandleHeaderContextMenu.handleHeaderContextMenu),
  'ChatDebug.handleInput': wrapCommand(HandleInput.handleInput),
  'ChatDebug.handleMessagePort': handleDirectMessagePort,
  'ChatDebug.handlePreviewTextPointerDown': wrapCommand(HandlePreviewTextPointerDown.handlePreviewTextPointerDown),
  'ChatDebug.handlePreviewTextScrollBarPointerDown': wrapCommand(HandlePreviewTextScrollBarPointerDown.handlePreviewTextScrollBarPointerDown),
  'ChatDebug.handlePreviewTextScrollBarPointerMove': wrapCommand(HandlePreviewTextScrollBarPointerMove.handlePreviewTextScrollBarPointerMove),
  'ChatDebug.handlePreviewTextScrollBarPointerUp': wrapCommand(HandlePreviewTextScrollBarPointerUp.handlePreviewTextScrollBarPointerUp),
  'ChatDebug.handlePreviewTextWheel': wrapCommand(HandlePreviewTextWheel.handlePreviewTextWheel),
  'ChatDebug.handleRootContextMenu': wrapCommand(HandleRootContextMenu.handleRootContextMenu),
  'ChatDebug.handleSashPointerDown': wrapCommand(HandleSashPointerDown.handleSashPointerDown),
  'ChatDebug.handleSashPointerMove': wrapCommand(HandleSashPointerMove.handleSashPointerMove),
  'ChatDebug.handleSashPointerUp': wrapCommand(HandleSashPointerUp.handleSashPointerUp),
  'ChatDebug.handleShowEventStreamFinishedEvents': wrapCommand(HandleVisibilityToggles.handleShowEventStreamFinishedEvents),
  'ChatDebug.handleShowInputEvents': wrapCommand(HandleVisibilityToggles.handleShowInputEvents),
  'ChatDebug.handleShowResponsePartEvents': wrapCommand(HandleVisibilityToggles.handleShowResponsePartEvents),
  'ChatDebug.handleTableBodyContextMenu': wrapCommand(HandleTableBodyContextMenu.handleTableBodyContextMenu),
  'ChatDebug.handleTableFocus': wrapCommand(HandleTableFocus.handleTableFocus),
  'ChatDebug.handleTableHeaderClick': wrapCommand(HandleTableHeaderClick.handleTableHeaderClick),
  'ChatDebug.handleTableResizerPointerDown': wrapCommand(HandleTableResizerPointerDown.handleTableResizerPointerDown),
  'ChatDebug.handleTableResizerPointerMove': wrapCommand(HandleTableResizerPointerMove.handleTableResizerPointerMove),
  'ChatDebug.handleTableResizerPointerUp': wrapCommand(HandleTableResizerPointerUp.handleTableResizerPointerUp),
  'ChatDebug.handleTableRowCopy': wrapCommand(HandleTableRowCopy.handleTableRowCopy),
  'ChatDebug.handleTableRowCopyAsFetch': wrapCommand(HandleTableRowCopyAsFetch.handleTableRowCopyAsFetch),
  'ChatDebug.handleTableRowDoubleClick': wrapCommand(HandleTableRowDoubleClick.handleTableRowDoubleClick),
  'ChatDebug.handleTableRowOpenInNewTab': wrapCommand(HandleTableRowOpenInNewTab.handleTableRowOpenInNewTab),
  'ChatDebug.handleTableScrollBarPointerDown': wrapCommand(HandleTableScrollBarPointerDown.handleTableScrollBarPointerDown),
  'ChatDebug.handleTableScrollBarPointerMove': wrapCommand(HandleTableScrollBarPointerMove.handleTableScrollBarPointerMove),
  'ChatDebug.handleTableScrollBarPointerUp': wrapCommand(HandleTableScrollBarPointerUp.handleTableScrollBarPointerUp),
  'ChatDebug.handleTableWheel': wrapCommand(HandleTableWheel.handleTableWheel),
  'ChatDebug.handleTimelineContextMenu': wrapCommand(HandleTimelineContextMenu.handleTimelineContextMenu),
  'ChatDebug.handleTimelineDoubleClick': wrapCommand(HandleTimelineDoubleClick.handleTimelineDoubleClick),
  'ChatDebug.handleTimelineEndSeconds': wrapCommand(HandleTimelineEndSeconds.handleTimelineEndSeconds),
  'ChatDebug.handleTimelinePointerDown': wrapCommand(HandleTimelinePointerDown.handleTimelinePointerDown),
  'ChatDebug.handleTimelinePointerLeave': wrapCommand(HandleTimelinePointerLeave.handleTimelinePointerLeave),
  'ChatDebug.handleTimelinePointerMove': wrapCommand(HandleTimelinePointerMove.handleTimelinePointerMove),
  'ChatDebug.handleTimelinePointerUp': wrapCommand(HandleTimelinePointerUp.handleTimelinePointerUp),
  'ChatDebug.handleTimelineRangePreset': wrapCommand(HandleTimelineRangePreset.handleTimelineRangePreset),
  'ChatDebug.handleTimelineStartSeconds': wrapCommand(HandleTimelineStartSeconds.handleTimelineStartSeconds),
  'ChatDebug.handleUseDevtoolsLayout': wrapCommand(HandleUseDevtoolsLayout.setUseDevtoolsLayout),
  'ChatDebug.loadContent': wrapCommand(LoadContent.loadContent),
  'ChatDebug.loadContent2': wrapCommand(LoadContent.loadContent),
  'ChatDebug.refresh': wrapCommand(Refresh.refresh),
  'ChatDebug.render2': render2,
  'ChatDebug.renderEventListeners': renderEventListeners,
  'ChatDebug.rerender': wrapCommand(Rerender.rerender),
  'ChatDebug.resetTableColumns': wrapCommand(ResetTableColumns.resetTableColumns),
  'ChatDebug.resize': wrapCommand(Resize.resize),
  'ChatDebug.saveState': wrapGetter(saveState),
  'ChatDebug.selectCurrent': wrapCommand(SelectCurrent.selectCurrent),
  'ChatDebug.selectDetailTab': wrapCommand(HandleDetailTab.selectDetailTab),
  'ChatDebug.setEvents': wrapCommand(SetEvents.setEvents),
  'ChatDebug.setSessionId': wrapCommand(SetSessionId.setSessionId),
  'ChatDebug.shouldHavePayload': wrapCommand(shouldHavePayload),
  'ChatDebug.terminate': terminate,
  'ChatDebug.toggleTableColumnVisibility': wrapCommand(ToggleTableColumnVisibility.toggleTableColumnVisibility),
}
