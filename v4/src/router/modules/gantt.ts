import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const ganttRouteConfig: RouteRecordConfig = {
  path: 'gantt',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      component: RouteLayout,
      children: [
        { path: 'size', name: 'ComponentGanttBaseSize', component: () => import('@/views/gantt/base/size/CodeExample.vue') },
        { path: 'field', name: 'ComponentGanttBaseField', component: () => import('@/views/gantt/base/field/CodeExample.vue') },
        { path: 'data', name: 'ComponentGanttBaseData', component: () => import('@/views/gantt/base/data/CodeExample.vue') },
        { path: 'date', name: 'ComponentGanttBaseDate', component: () => import('@/views/gantt/base/date/CodeExample.vue') },
        { path: 'tableWidth', name: 'ComponentGanttBaseTableWidth', component: () => import('@/views/gantt/base/tableWidth/CodeExample.vue') },
        { path: 'border', name: 'ComponentGanttBaseBorder', component: () => import('@/views/gantt/base/border/CodeExample.vue') },
        { path: 'stripe', name: 'ComponentGanttBaseStripe', component: () => import('@/views/gantt/base/stripe/CodeExample.vue') },
        { path: 'resizable', name: 'ComponentGanttBaseResizable', component: () => import('@/views/gantt/base/resizable/CodeExample.vue') },
        { path: 'resizableHeight', name: 'ComponentGanttBaseResizableHeight', component: () => import('@/views/gantt/base/resizableHeight/CodeExample.vue') },
        { path: 'autoHeight', name: 'ComponentGanttBaseAutoHeight', component: () => import('@/views/gantt/base/autoHeight/CodeExample.vue') },
        { path: 'fixed', name: 'ComponentGanttBaseFixed', component: () => import('@/views/gantt/base/fixed/CodeExample.vue') },
        { path: 'group', name: 'ComponentGanttBaseGroup', component: () => import('@/views/gantt/base/group/CodeExample.vue') },
        { path: 'sort', name: 'ComponentGanttBaseSort', component: () => import('@/views/gantt/base/sort/CodeExample.vue') },
        { path: 'filter', name: 'ComponentGanttBaseFilter', component: () => import('@/views/gantt/base/filter/CodeExample.vue') },
        { path: 'loading', name: 'ComponentGanttBaseLoading', component: () => import('@/views/gantt/base/loading/CodeExample.vue') },
        { path: 'resize', name: 'ComponentGanttBaseResize', component: () => import('@/views/gantt/base/resize/CodeExample.vue') },
        { path: 'height', name: 'ComponentGanttBaseHeight', component: () => import('@/views/gantt/base/height/CodeExample.vue') },
        { path: 'maxHeight', name: 'ComponentGanttBaseMaxHeight', component: () => import('@/views/gantt/base/maxHeight/CodeExample.vue') },
        { path: 'minHeight', name: 'ComponentGanttBaseMinHeight', component: () => import('@/views/gantt/base/minHeight/CodeExample.vue') },
        { path: 'width', name: 'ComponentGanttBaseWidth', component: () => import('@/views/gantt/base/width/CodeExample.vue') },
        { path: 'minWidth', name: 'ComponentGanttBaseMinWidth', component: () => import('@/views/gantt/base/minWidth/CodeExample.vue') },
        { path: 'maxWidth', name: 'ComponentGanttBaseMaxWidth', component: () => import('@/views/gantt/base/maxWidth/CodeExample.vue') },
        { path: 'fixedFull', name: 'ComponentGanttBaseFixedFull', component: () => import('@/views/gantt/base/fixedFull/CodeExample.vue') },
        { path: 'header', name: 'ComponentGanttBaseHeader', component: () => import('@/views/gantt/base/header/CodeExample.vue') },
        { path: 'format', name: 'ComponentGanttBaseFormat', component: () => import('@/views/gantt/base/format/CodeExample.vue') },
        { path: 'html', name: 'ComponentGanttBaseHtml', component: () => import('@/views/gantt/base/html/CodeExample.vue') },
        { path: 'empty', name: 'ComponentGanttBaseEmpty', component: () => import('@/views/gantt/base/empty/CodeExample.vue') },
        { path: 'loadData', name: 'ComponentGanttBaseLoadData', component: () => import('@/views/gantt/base/loadData/CodeExample.vue') },
        { path: 'columns', name: 'ComponentGanttBaseColumns', component: () => import('@/views/gantt/base/columns/CodeExample.vue') },
        { path: 'rowKey', name: 'ComponentGanttBaseRowKey', component: () => import('@/views/gantt/base/rowKey/CodeExample.vue') },
        { path: 'align', name: 'ComponentGanttBaseAlign', component: () => import('@/views/gantt/base/align/CodeExample.vue') },
        { path: 'dynamicStyle', name: 'ComponentGanttBaseDynamicStyle', component: () => import('@/views/gantt/base/dynamicStyle/CodeExample.vue') },
        { path: 'style', name: 'ComponentGanttBaseStyle', component: () => import('@/views/gantt/base/style/CodeExample.vue') },
        { path: 'titlePrefix', name: 'ComponentGanttBaseTitlePrefix', component: () => import('@/views/gantt/base/titlePrefix/CodeExample.vue') },
        { path: 'titleSuffix', name: 'ComponentGanttBaseTitleSuffix', component: () => import('@/views/gantt/base/titleSuffix/CodeExample.vue') },
        { path: 'tooltip', name: 'ComponentGanttBaseTooltip', component: () => import('@/views/gantt/base/tooltip/CodeExample.vue') },
        { path: 'getColumn', name: 'ComponentGanttBaseGetColumn', component: () => import('@/views/gantt/base/getColumn/CodeExample.vue') },
        { path: 'getData', name: 'ComponentGanttBaseGetData', component: () => import('@/views/gantt/base/getData/CodeExample.vue') },
        { path: 'currentColumn', name: 'ComponentGanttBaseCurrentColumn', component: () => import('@/views/gantt/base/currentColumn/CodeExample.vue') },
        { path: 'seq', name: 'ComponentGanttBaseSeq', component: () => import('@/views/gantt/base/seq/CodeExample.vue') },
        { path: 'basic', name: 'ComponentGanttBaseBasic', component: () => import('@/views/gantt/base/basic/CodeExample.vue') },
        { path: 'full', name: 'ComponentGanttBaseFull', component: () => import('@/views/gantt/base/full/CodeExample.vue') },
        { path: 'autoWidth', name: 'ComponentGanttBaseAutoWidth', component: () => import('@/views/gantt/base/autoWidth/CodeExample.vue') },
        { path: 'columnHeight', name: 'ComponentGanttBaseColumnHeight', component: () => import('@/views/gantt/base/columnHeight/CodeExample.vue') },
        { path: 'round', name: 'ComponentGanttBaseRound', component: () => import('@/views/gantt/base/round/CodeExample.vue') },
        { path: 'visible', name: 'ComponentGanttBaseVisible', component: () => import('@/views/gantt/base/visible/CodeExample.vue') }
      ]
    },
    {
      path: 'nowLine',
      component: RouteLayout,
      children: [
        { path: 'showNowLine', name: 'ComponentGanttNowLineShowNowLine', component: () => import('@/views/gantt/nowLine/showNowLine/CodeExample.vue') },
        { path: 'color', name: 'ComponentGanttNowLineColor', component: () => import('@/views/gantt/nowLine/color/CodeExample.vue') },
        { path: 'width', name: 'ComponentGanttNowLineWidth', component: () => import('@/views/gantt/nowLine/width/CodeExample.vue') },
        { path: 'mode', name: 'ComponentGanttNowLineMode', component: () => import('@/views/gantt/nowLine/mode/CodeExample.vue') }
      ]
    },
    {
      path: 'taskBar',
      component: RouteLayout,
      children: [
        { path: 'showProgress', name: 'ComponentGanttTaskBarShowProgress', component: () => import('@/views/gantt/taskBar/showProgress/CodeExample.vue') },
        { path: 'showContent', name: 'ComponentGanttTaskBarShowContent', component: () => import('@/views/gantt/taskBar/showContent/CodeExample.vue') },
        { path: 'barColor', name: 'ComponentGanttTaskBarBarColor', component: () => import('@/views/gantt/taskBar/barColor/CodeExample.vue') },
        { path: 'round', name: 'ComponentGanttTaskBarRound', component: () => import('@/views/gantt/taskBar/round/CodeExample.vue') },
        { path: 'showTooltip', name: 'ComponentGanttTaskBarShowTooltip', component: () => import('@/views/gantt/taskBar/showTooltip/CodeExample.vue') },
        {
          path: 'template',
          component: RouteLayout,
          children: [
            { path: 'taskBar', name: 'ComponentGanttTaskBarTemplateTaskBar', component: () => import('@/views/gantt/taskBar/template/taskBar/CodeExample.vue') },
            { path: 'taskBarTip', name: 'ComponentGanttTaskBarTemplateTaskBarTip', component: () => import('@/views/gantt/taskBar/template/taskBarTip/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'taskView',
      component: RouteLayout,
      children: [
        { path: 'gridding', name: 'ComponentGanttTaskViewGridding', component: () => import('@/views/gantt/taskView/gridding/CodeExample.vue') },
        { path: 'border', name: 'ComponentGanttTaskViewBorder', component: () => import('@/views/gantt/taskView/border/CodeExample.vue') },
        { path: 'cellWidth', name: 'ComponentGanttTaskViewCellWidth', component: () => import('@/views/gantt/taskView/cellWidth/CodeExample.vue') },
        { path: 'rowClass', name: 'ComponentGanttTaskViewRowClass', component: () => import('@/views/gantt/taskView/rowClass/CodeExample.vue') },
        { path: 'rowStyle', name: 'ComponentGanttTaskViewRowStyle', component: () => import('@/views/gantt/taskView/rowStyle/CodeExample.vue') },
        { path: 'cellClass', name: 'ComponentGanttTaskViewCellClass', component: () => import('@/views/gantt/taskView/cellClass/CodeExample.vue') },
        { path: 'cellStyle', name: 'ComponentGanttTaskViewCellStyle', component: () => import('@/views/gantt/taskView/cellStyle/CodeExample.vue') }
      ]
    },
    {
      path: 'split',
      component: RouteLayout,
      children: [
        { path: 'showCollapse', name: 'ComponentGanttTaskSplitShowCollapse', component: () => import('@/views/gantt/split/showCollapse/CodeExample.vue') },
        { path: 'collapseBtn', name: 'ComponentGanttTaskSplitCollapseBtn', component: () => import('@/views/gantt/split/collapseBtn/CodeExample.vue') },
        { path: 'resize', name: 'ComponentGanttTaskSplitResize', component: () => import('@/views/gantt/split/resize/CodeExample.vue') },
        { path: 'animation', name: 'ComponentGanttTaskSplitAnimation', component: () => import('@/views/gantt/split/animation/CodeExample.vue') }
      ]
    },
    {
      path: 'cell',
      component: RouteLayout,
      children: [
        { path: 'padding', name: 'ComponentGanttCellPadding', component: () => import('@/views/gantt/cell/padding/CodeExample.vue') },
        { path: 'height', name: 'ComponentGanttCellHeight', component: () => import('@/views/gantt/cell/height/CodeExample.vue') }
      ]
    },
    {
      path: 'merge',
      component: RouteLayout,
      children: [
        { path: 'row', name: 'ComponentGanttMergeRow', component: () => import('@/views/gantt/merge/row/CodeExample.vue') },
        { path: 'column', name: 'ComponentGanttMergeColumn', component: () => import('@/views/gantt/merge/column/CodeExample.vue') },
        { path: 'header', name: 'ComponentGanttMergeHeader', component: () => import('@/views/gantt/merge/header/CodeExample.vue') }
      ]
    },
    {
      path: 'footer',
      component: RouteLayout,
      children: [
        { path: 'showFooter', name: 'ComponentGanttFooterShowFooter', component: () => import('@/views/gantt/footer/showFooter/CodeExample.vue') },
        { path: 'footerData', name: 'ComponentGanttFooterFooterData', component: () => import('@/views/gantt/footer/footerData/CodeExample.vue') }
      ]
    },
    {
      path: 'radio',
      component: RouteLayout,
      children: [
        { path: 'highlight', name: 'ComponentGanttRadioHighlight', component: () => import('@/views/gantt/radio/highlight/CodeExample.vue') },
        { path: 'checkMethod', name: 'ComponentGanttRadioCheckMethod', component: () => import('@/views/gantt/radio/checkMethod/CodeExample.vue') },
        { path: 'trigger', name: 'ComponentGanttRadioTrigger', component: () => import('@/views/gantt/radio/trigger/CodeExample.vue') },
        { path: 'visibleMethod', name: 'ComponentGanttRadioVisibleMethod', component: () => import('@/views/gantt/radio/visibleMethod/CodeExample.vue') }
      ]
    },
    {
      path: 'cellRender',
      component: RouteLayout,
      children: [
        { path: 'format-number-input', name: 'ComponentGanttCellRenderFormatNumberInput', component: () => import('@/views/gantt/cellRender/format-number-input/CodeExample.vue') },
        { path: 'format-option', name: 'ComponentGanttCellRenderFormatOption', component: () => import('@/views/gantt/cellRender/format-option/CodeExample.vue') },
        { path: 'format-tree', name: 'ComponentGanttCellRenderFormatTree', component: () => import('@/views/gantt/cellRender/format-tree/CodeExample.vue') },
        { path: 'vxe-text', name: 'ComponentGanttCellRenderVxeText', component: () => import('@/views/gantt/cellRender/vxe-text/CodeExample.vue') },
        { path: 'vxe-link', name: 'ComponentGanttCellRenderVxeLink', component: () => import('@/views/gantt/cellRender/vxe-link/CodeExample.vue') },
        { path: 'vxe-switch', name: 'ComponentGanttCellRenderVxeSwitch', component: () => import('@/views/gantt/cellRender/vxe-switch/CodeExample.vue') },
        { path: 'vxe-radio', name: 'ComponentGanttCellRenderVxeRadioGroup', component: () => import('@/views/gantt/cellRender/vxe-radio-group/CodeExample.vue') },
        { path: 'vxe-checkbox', name: 'ComponentGanttCellRenderVxeCheckbox', component: () => import('@/views/gantt/cellRender/vxe-checkbox/CodeExample.vue') },
        { path: 'vxe-checkbox-group', name: 'ComponentGanttCellRenderVxeCheckboxGroup', component: () => import('@/views/gantt/cellRender/vxe-checkbox-group/CodeExample.vue') },
        { path: 'vxe-button', name: 'ComponentGanttCellRenderVxeButton', component: () => import('@/views/gantt/cellRender/vxe-button/CodeExample.vue') },
        { path: 'vxe-button-group', name: 'ComponentGanttCellRenderVxeButtonGroup', component: () => import('@/views/gantt/cellRender/vxe-button-group/CodeExample.vue') },
        { path: 'vxe-image', name: 'ComponentGanttCellRenderVxeImage', component: () => import('@/views/gantt/cellRender/vxe-image/CodeExample.vue') },
        { path: 'vxe-image-group', name: 'ComponentGanttCellRenderVxeImageGroup', component: () => import('@/views/gantt/cellRender/vxe-image-group/CodeExample.vue') },
        { path: 'vxe-text-ellipsis', name: 'ComponentGanttCellRenderVxeTextEllipsis', component: () => import('@/views/gantt/cellRender/vxe-text-ellipsis/CodeExample.vue') },
        { path: 'vxe-rate', name: 'ComponentGanttCellRenderVxeRate', component: () => import('@/views/gantt/cellRender/vxe-rate/CodeExample.vue') },
        { path: 'vxe-upload', name: 'ComponentGanttCellRenderVxeUpload', component: () => import('@/views/gantt/cellRender/vxe-upload/CodeExample.vue') },
        { path: 'vxe-slider', name: 'ComponentGanttCellRenderVxeSlider', component: () => import('@/views/gantt/cellRender/vxe-slider/CodeExample.vue') },
        { path: 'allEdit', name: 'ComponentGanttCellRenderAllEdit', component: () => import('@/views/gantt/cellRender/allEdit/CodeExample.vue') }
      ]
    },
    {
      path: 'cellTemplate',
      component: RouteLayout,
      children: [
        { path: 'vxe-text', name: 'ComponentGanttCellTemplateVxeText', component: () => import('@/views/gantt/cellTemplate/vxe-text/CodeExample.vue') },
        { path: 'vxe-link', name: 'ComponentGanttCellTemplateVxeLink', component: () => import('@/views/gantt/cellTemplate/vxe-link/CodeExample.vue') },
        { path: 'vxe-tag', name: 'ComponentGanttCellTemplateVxeTag', component: () => import('@/views/gantt/cellTemplate/vxe-tag/CodeExample.vue') },
        { path: 'vxe-checkbox', name: 'ComponentGanttCellTemplateVxeCheckbox', component: () => import('@/views/gantt/cellTemplate/vxe-checkbox/CodeExample.vue') },
        { path: 'vxe-checkbox-group', name: 'ComponentGanttCellTemplateVxeCheckboxGroup', component: () => import('@/views/gantt/cellTemplate/vxe-checkbox-group/CodeExample.vue') },
        { path: 'vxe-switch', name: 'ComponentGanttCellTemplateVxeSwitch', component: () => import('@/views/gantt/cellTemplate/vxe-switch/CodeExample.vue') },
        { path: 'vxe-button-group', name: 'ComponentGanttCellTemplateVxeButtonGroup', component: () => import('@/views/gantt/cellTemplate/vxe-button-group/CodeExample.vue') },
        { path: 'vxe-button', name: 'ComponentGanttCellTemplateVxeButton', component: () => import('@/views/gantt/cellTemplate/vxe-button/CodeExample.vue') },
        { path: 'vxe-image', name: 'ComponentGanttCellTemplateVxeImage', component: () => import('@/views/gantt/cellTemplate/vxe-image/CodeExample.vue') },
        { path: 'vxe-input', name: 'ComponentGanttCellTemplateVxeInput', component: () => import('@/views/gantt/cellTemplate/vxe-input/CodeExample.vue') },
        { path: 'vxe-textarea', name: 'ComponentGanttCellTemplateVxeTextarea', component: () => import('@/views/gantt/cellTemplate/vxe-textarea/CodeExample.vue') },
        { path: 'vxe-upload', name: 'ComponentGanttCellTemplateVxeUpload', component: () => import('@/views/gantt/cellTemplate/vxe-upload/CodeExample.vue') },
        { path: 'vxe-modal', name: 'ComponentGanttCellTemplateVxeModal', component: () => import('@/views/gantt/cellTemplate/vxe-modal/CodeExample.vue') },
        { path: 'vxe-drawer', name: 'ComponentGanttCellTemplateVxeDrawer', component: () => import('@/views/gantt/cellTemplate/vxe-drawer/CodeExample.vue') },
        { path: 'vxe-image-group', name: 'ComponentGanttCellTemplateVxeImageGroup', component: () => import('@/views/gantt/cellTemplate/vxe-image-group/CodeExample.vue') },
        { path: 'vxe-radio-group', name: 'ComponentGanttCellTemplateVxeRadioGroup', component: () => import('@/views/gantt/cellTemplate/vxe-radio-group/CodeExample.vue') },
        { path: 'vxe-rate', name: 'ComponentGanttCellTemplateVxeRate', component: () => import('@/views/gantt/cellTemplate/vxe-rate/CodeExample.vue') },
        { path: 'vxe-slider', name: 'ComponentGanttCellTemplateVxeSlider', component: () => import('@/views/gantt/cellTemplate/vxe-slider/CodeExample.vue') },
        { path: 'vxe-text-ellipsis', name: 'ComponentGanttCellTemplateVxeTextEllipsis', component: () => import('@/views/gantt/cellTemplate/vxe-text-ellipsis/CodeExample.vue') },
        { path: 'allEdit', name: 'ComponentGanttCellTemplateAllEdit', component: () => import('@/views/gantt/cellTemplate/allEdit/CodeExample.vue') }
      ]
    },
    {
      path: 'cellTip',
      component: RouteLayout,
      children: [
        { path: 'mode', name: 'ComponentGanttCellTipMode', component: () => import('@/views/gantt/cellTip/mode/CodeExample.vue') },
        { path: 'showAll', name: 'ComponentGanttCellTipShowAll', component: () => import('@/views/gantt/cellTip/showAll/CodeExample.vue') },
        { path: 'wh', name: 'ComponentGanttCellTipWh', component: () => import('@/views/gantt/cellTip/wh/CodeExample.vue') }
      ]
    },
    {
      path: 'colResizable',
      component: RouteLayout,
      children: [
        { path: 'mode', name: 'ComponentGanttColResizableMode', component: () => import('@/views/gantt/colResizable/mode/CodeExample.vue') },
        { path: 'group', name: 'ComponentGanttColResizableGroup', component: () => import('@/views/gantt/colResizable/group/CodeExample.vue') },
        { path: 'fixed', name: 'ComponentGanttColResizableFixed', component: () => import('@/views/gantt/colResizable/fixed/CodeExample.vue') },
        { path: 'dblclickAutoWidth', name: 'ComponentGanttColResizableDblclickAutoWidth', component: () => import('@/views/gantt/colResizable/dblclickAutoWidth/CodeExample.vue') },
        { path: 'allColumnDrag', name: 'ComponentGanttColResizableAllColumnDrag', component: () => import('@/views/gantt/colResizable/allColumnDrag/CodeExample.vue') },
        { path: 'minWidth', name: 'ComponentGanttColResizableMinWidth', component: () => import('@/views/gantt/colResizable/minWidth/CodeExample.vue') },
        { path: 'maxWidth', name: 'ComponentGanttColResizableMaxWidth', component: () => import('@/views/gantt/colResizable/maxWidth/CodeExample.vue') },
        { path: 'manual', name: 'ComponentGanttColResizableManual', component: () => import('@/views/gantt/colResizable/manual/CodeExample.vue') }
      ]
    },
    {
      path: 'checkbox',
      component: RouteLayout,
      children: [
        { path: 'highlight', name: 'ComponentGanttCheckboxHighlight', component: () => import('@/views/gantt/checkbox/highlight/CodeExample.vue') },
        { path: 'field', name: 'ComponentGanttCheckboxField', component: () => import('@/views/gantt/checkbox/field/CodeExample.vue') },
        { path: 'checkMethod', name: 'ComponentGanttCheckboxCheckMethod', component: () => import('@/views/gantt/checkbox/checkMethod/CodeExample.vue') },
        { path: 'batch', name: 'ComponentGanttCheckboxBatch', component: () => import('@/views/gantt/checkbox/batch/CodeExample.vue') },
        { path: 'showRecords', name: 'ComponentGanttCheckboxShowRecords', component: () => import('@/views/gantt/checkbox/showRecords/CodeExample.vue') },
        { path: 'template', name: 'ComponentGanttCheckboxTemplate', component: () => import('@/views/gantt/checkbox/template/CodeExample.vue') },
        { path: 'customChecked', name: 'ComponentGanttCheckboxCustomChecked', component: () => import('@/views/gantt/checkbox/customChecked/CodeExample.vue') },
        { path: 'range', name: 'ComponentGanttCheckboxRange', component: () => import('@/views/gantt/checkbox/range/CodeExample.vue') },
        { path: 'reserve', name: 'ComponentGanttCheckboxReserve', component: () => import('@/views/gantt/checkbox/reserve/CodeExample.vue') },
        { path: 'showReserveStatus', name: 'ComponentGanttCheckboxShowReserveStatus', component: () => import('@/views/gantt/checkbox/showReserveStatus/CodeExample.vue') },
        { path: 'trigger', name: 'ComponentGanttCheckboxTrigger', component: () => import('@/views/gantt/checkbox/trigger/CodeExample.vue') },
        { path: 'visibleMethod', name: 'ComponentGanttCheckboxVisibleMethod', component: () => import('@/views/gantt/checkbox/visibleMethod/CodeExample.vue') }
      ]
    },
    {
      path: 'currentRow',
      component: RouteLayout,
      children: [
        { path: 'base', name: 'ComponentGanttCurrentRowBase', component: () => import('@/views/gantt/currentRow/base/CodeExample.vue') },
        { path: 'trigger', name: 'ComponentGanttCurrentTrigger', component: () => import('@/views/gantt/currentRow/trigger/CodeExample.vue') }
      ]
    },
    {
      path: 'tree',
      component: RouteLayout,
      children: [
        { path: 'basic', name: 'ComponentGanttTreeBasic', component: () => import('@/views/gantt/tree/basic/CodeExample.vue') },
        { path: 'leveling', name: 'ComponentGanttTreeLeveling', component: () => import('@/views/gantt/tree/leveling/CodeExample.vue') },
        { path: 'hierarchy', name: 'ComponentGanttTreeHierarchy', component: () => import('@/views/gantt/tree/hierarchy/CodeExample.vue') },
        { path: 'stripe', name: 'ComponentGanttTreeStripe', component: () => import('@/views/gantt/tree/stripe/CodeExample.vue') },
        { path: 'seqMode', name: 'ComponentGanttTreeSeqMode', component: () => import('@/views/gantt/tree/seqMode/CodeExample.vue') },
        { path: 'icon', name: 'ComponentGanttTreeIcon', component: () => import('@/views/gantt/tree/icon/CodeExample.vue') },
        {
          path: 'line',
          component: RouteLayout,
          children: [
            { path: 'showLine', name: 'ComponentGanttTreeLineShowLine', component: () => import('@/views/gantt/tree/line/showLine/CodeExample.vue') },
            { path: 'indent', name: 'ComponentGanttTreeLineIndent', component: () => import('@/views/gantt/tree/line/indent/CodeExample.vue') },
            { path: 'width', name: 'ComponentGanttTreeLineWidth', component: () => import('@/views/gantt/tree/line/width/CodeExample.vue') },
            { path: 'type', name: 'ComponentGanttTreeLineType', component: () => import('@/views/gantt/tree/line/type/CodeExample.vue') },
            { path: 'color', name: 'ComponentGanttTreeLineColor', component: () => import('@/views/gantt/tree/line/color/CodeExample.vue') }
          ]
        },
        { path: 'maxHeight', name: 'ComponentGanttTreeMaxHeight', component: () => import('@/views/gantt/tree/maxHeight/CodeExample.vue') },
        { path: 'accordion', name: 'ComponentGanttTreeAccordion', component: () => import('@/views/gantt/tree/accordion/CodeExample.vue') },
        { path: 'currentRow', name: 'ComponentGanttTreeCurrentRow', component: () => import('@/views/gantt/tree/currentRow/CodeExample.vue') },
        { path: 'currentColumn', name: 'ComponentGanttTreeCurrentColumn', component: () => import('@/views/gantt/tree/currentColumn/CodeExample.vue') },
        { path: 'radio', name: 'ComponentGanttTreeRadio', component: () => import('@/views/gantt/tree/radio/CodeExample.vue') },
        {
          path: 'checkbox',
          component: RouteLayout,
          children: [
            { path: 'base', name: 'ComponentGanttTreeCheckboxBase', component: () => import('@/views/gantt/tree/checkbox/base/CodeExample.vue') },
            { path: 'defaultCheck', name: 'ComponentGanttTreeCheckboxDefaultCheck', component: () => import('@/views/gantt/tree/checkbox/defaultCheck/CodeExample.vue') },
            { path: 'labelField', name: 'ComponentGanttTreeCheckboxLabelField', component: () => import('@/views/gantt/tree/checkbox/labelField/CodeExample.vue') },
            { path: 'checkStrictly', name: 'ComponentGanttTreeCheckboxCheckStrictly', component: () => import('@/views/gantt/tree/checkbox/checkStrictly/CodeExample.vue') },
            { path: 'strictlyHeader', name: 'ComponentGanttTreeCheckboxStrictlyHeader', component: () => import('@/views/gantt/tree/checkbox/strictlyHeader/CodeExample.vue') }
          ]
        },
        { path: 'sort', name: 'ComponentGanttTreeSort', component: () => import('@/views/gantt/tree/sort/CodeExample.vue') },
        { path: 'filter', name: 'ComponentGanttTreeFilter', component: () => import('@/views/gantt/tree/filter/CodeExample.vue') },
        { path: 'fixed', name: 'ComponentGanttTreeFixed', component: () => import('@/views/gantt/tree/fixed/CodeExample.vue') },
        { path: 'expandRowKeys', name: 'ComponentGanttTreeExpandRowKeys', component: () => import('@/views/gantt/tree/expandRowKeys/CodeExample.vue') },
        { path: 'group', name: 'ComponentGanttTreeGroup', component: () => import('@/views/gantt/tree/group/CodeExample.vue') },
        { path: 'groupFields', name: 'ComponentGanttTreeGroupFields', component: () => import('@/views/gantt/tree/groupFields/CodeExample.vue') },
        { path: 'spanMethod', name: 'ComponentGanttTreeSpanMethod', component: () => import('@/views/gantt/tree/spanMethod/CodeExample.vue') },
        { path: 'menu', name: 'ComponentGanttTreeMenu', component: () => import('@/views/gantt/tree/menu/CodeExample.vue') },
        { path: 'product1', name: 'ComponentGanttTreeProduct1', component: () => import('@/views/gantt/tree/product1/CodeExample.vue') }
      ]
    },
    {
      path: 'subview',
      component: RouteLayout,
      children: [
        { path: 'inline', name: 'ComponentGanttTreeSubviewInline', component: () => import('@/views/gantt/subview/inline/CodeExample.vue') },
        { path: 'showOverview', name: 'ComponentGanttTreeSubviewShowOverview', component: () => import('@/views/gantt/subview/showOverview/CodeExample.vue') },
        { path: 'barColor', name: 'ComponentGanttTreeSubviewBarColor', component: () => import('@/views/gantt/subview/barColor/CodeExample.vue') },
        {
          path: 'template',
          component: RouteLayout,
          children: [
            { path: 'taskBar', name: 'ComponentGanttTreeSubviewTemplateTaskBar', component: () => import('@/views/gantt/subview/template/taskBar/CodeExample.vue') },
            { path: 'taskBarOverview', name: 'ComponentGanttTreeSubviewTemplateTaskBarOverview', component: () => import('@/views/gantt/subview/template/taskBarOverview/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'edit',
      component: RouteLayout,
      children: [
        { path: 'tableCell', name: 'ComponentGanttEditTableCell', component: () => import('@/views/gantt/edit/tableCell/CodeExample.vue') },
        { path: 'tableRow', name: 'ComponentGanttEditTableRow', component: () => import('@/views/gantt/edit/tableRow/CodeExample.vue') },
        { path: 'taskBar', name: 'ComponentGanttEditTaskBar', component: () => import('@/views/gantt/edit/taskBar/CodeExample.vue') }
      ]
    },
    {
      path: 'validate',
      component: RouteLayout,
      children: [
        { path: 'rules', name: 'ComponentGanttValidateRules', component: () => import('@/views/gantt/validate/rules/CodeExample.vue') },
        { path: 'string', name: 'ComponentGanttValidateString', component: () => import('@/views/gantt/validate/string/CodeExample.vue') },
        { path: 'number', name: 'ComponentGanttValidateNumber', component: () => import('@/views/gantt/validate/number/CodeExample.vue') },
        { path: 'regexp', name: 'ComponentGanttValidateRegexp', component: () => import('@/views/gantt/validate/regexp/CodeExample.vue') },
        { path: 'array', name: 'ComponentGanttValidateArray', component: () => import('@/views/gantt/validate/array/CodeExample.vue') },
        { path: 'field', name: 'ComponentGanttValidateField', component: () => import('@/views/gantt/validate/field/CodeExample.vue') },
        { path: 'custom', name: 'ComponentGanttValidateCustom', component: () => import('@/views/gantt/validate/custom/CodeExample.vue') },
        { path: 'mode', name: 'ComponentGanttValidateMode', component: () => import('@/views/gantt/validate/mode/CodeExample.vue') },
        { path: 'validateField', name: 'ComponentGanttValidateValidateField', component: () => import('@/views/gantt/validate/validateField/CodeExample.vue') },
        { path: 'theme', name: 'ComponentGanttValidateTheme', component: () => import('@/views/gantt/validate/theme/CodeExample.vue') },
        { path: 'autoClear', name: 'ComponentGanttValidateAutoClear', component: () => import('@/views/gantt/validate/autoClear/CodeExample.vue') },
        {
          path: 'template',
          component: RouteLayout,
          children: [
            { path: 'edit', name: 'ComponentGanttValidateTemplateEdit', component: () => import('@/views/gantt/validate/template/edit/CodeExample.vue') },
            { path: 'valid', name: 'ComponentGanttValidateTemplateValid', component: () => import('@/views/gantt/validate/template/valid/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'rowResizable',
      component: RouteLayout,
      children: [
        { path: 'base', name: 'ComponentGanttRowResizableBase', component: () => import('@/views/gantt/rowResizable/base/CodeExample.vue') },
        { path: 'fixed', name: 'ComponentGanttRowResizableFixed', component: () => import('@/views/gantt/rowResizable/fixed/CodeExample.vue') },
        { path: 'dblclickAutoHeight', name: 'ComponentGanttRowResizableDblclickAutoHeight', component: () => import('@/views/gantt/rowResizable/dblclickAutoHeight/CodeExample.vue') },
        { path: 'allRowDrag', name: 'ComponentGanttRowResizableAllRowDrag', component: () => import('@/views/gantt/rowResizable/allRowDrag/CodeExample.vue') },
        { path: 'manual', name: 'ComponentGanttRowResizableManual', component: () => import('@/views/gantt/rowResizable/manual/CodeExample.vue') }
      ]
    },
    {
      path: 'rowDrag',
      component: RouteLayout,
      children: [
        { path: 'sort', name: 'ComponentGanttRowDragSort', component: () => import('@/views/gantt/rowDrag/sort/CodeExample.vue') },
        { path: 'fixed', name: 'ComponentGanttRowDragFixed', component: () => import('@/views/gantt/rowDrag/fixed/CodeExample.vue') },
        { path: 'icon', name: 'ComponentGanttRowDragIcon', component: () => import('@/views/gantt/rowDrag/icon/CodeExample.vue') },
        {
          path: 'tree',
          component: RouteLayout,
          children: [
            { path: 'base', name: 'ComponentGanttRowDragTreeBase', component: () => import('@/views/gantt/rowDrag/tree/base/CodeExample.vue') },
            { path: 'peerDrag', name: 'ComponentGanttRowDragTreePeerDrag', component: () => import('@/views/gantt/rowDrag/tree/peerDrag/CodeExample.vue') },
            { path: 'cossDrag', name: 'ComponentGanttRowDragTreeCossDrag', component: () => import('@/views/gantt/rowDrag/tree/cossDrag/CodeExample.vue') },
            { path: 'selfToChildDrag', name: 'ComponentGanttRowDragTreeSelfToChildDrag', component: () => import('@/views/gantt/rowDrag/tree/selfToChildDrag/CodeExample.vue') },
            { path: 'toChildDrag', name: 'ComponentGanttRowDragTreeToChildDrag', component: () => import('@/views/gantt/rowDrag/tree/toChildDrag/CodeExample.vue') },
            { path: 'cossTable', name: 'ComponentGanttRowDragTreeCossTable', component: () => import('@/views/gantt/rowDrag/tree/cossTable/CodeExample.vue') }
          ]
        },
        { path: 'events', name: 'ComponentGanttRowDragEvents', component: () => import('@/views/gantt/rowDrag/events/CodeExample.vue') },
        { path: 'dragMethod', name: 'ComponentGanttRowDragDragMethod', component: () => import('@/views/gantt/rowDrag/dragMethod/CodeExample.vue') },
        { path: 'manual', name: 'ComponentGanttRowDragManual', component: () => import('@/views/gantt/rowDrag/manual/CodeExample.vue') },
        { path: 'cossTable', name: 'ComponentGanttRowDragCossTable', component: () => import('@/views/gantt/rowDrag/cossTable/CodeExample.vue') }
      ]
    },
    {
      path: 'rowGroup',
      component: RouteLayout,
      children: [
        { path: 'basic', name: 'ComponentGanttRowGroupBasic', component: () => import('@/views/gantt/rowGroup/basic/CodeExample.vue') },
        { path: 'groupFields', name: 'ComponentGanttRowGroupGroupFields', component: () => import('@/views/gantt/rowGroup/groupFields/CodeExample.vue') },
        { path: 'handleSet', name: 'ComponentGanttRowGroupHandleSet', component: () => import('@/views/gantt/rowGroup/handleSet/CodeExample.vue') }
      ]
    },
    {
      path: 'menu',
      component: RouteLayout,
      children: [
        { path: 'prefixConfig', name: 'ComponentGanttMenuPrefixConfig', component: () => import('@/views/gantt/menu/prefixConfig/CodeExample.vue') },
        { path: 'suffixConfig', name: 'ComponentGanttMenuSuffixConfig', component: () => import('@/views/gantt/menu/suffixConfig/CodeExample.vue') },
        { path: 'full', name: 'ComponentGanttMenuFull', component: () => import('@/views/gantt/menu/full/CodeExample.vue') },
        { path: 'privilege', name: 'ComponentGanttMenuPrivilege', component: () => import('@/views/gantt/menu/privilege/CodeExample.vue') },
        { path: 'permissionCode', name: 'ComponentGanttMenuPermissionCode', component: () => import('@/views/gantt/menu/permissionCode/CodeExample.vue') }
      ]
    },
    {
      path: 'form',
      component: RouteLayout,
      children: [
        { path: 'search', name: 'ComponentGanttFormSearch', component: () => import('@/views/gantt/form/search/CodeExample.vue') },
        { path: 'formData', name: 'ComponentGanttFormFormData', component: () => import('@/views/gantt/form/formData/CodeExample.vue') },
        { path: 'collapse', name: 'ComponentGanttFormCollapse', component: () => import('@/views/gantt/form/collapse/CodeExample.vue') },
        { path: 'itemTemplate', name: 'ComponentGanttFormItemTemplate', component: () => import('@/views/gantt/form/itemTemplate/CodeExample.vue') },
        { path: 'template', name: 'ComponentGanttFormTemplate', component: () => import('@/views/gantt/form/template/CodeExample.vue') }
      ]
    },
    {
      path: 'toolbar',
      component: RouteLayout,
      children: [
        { path: 'buttons', name: 'ComponentGanttToolbarButtons', component: () => import('@/views/gantt/toolbar/buttons/CodeExample.vue') },
        { path: 'tools', name: 'ComponentGanttToolbarTools', component: () => import('@/views/gantt/toolbar/tools/CodeExample.vue') },
        { path: 'refresh', name: 'ComponentGanttToolbarRefresh', component: () => import('@/views/gantt/toolbar/refresh/CodeExample.vue') },
        { path: 'zoom', name: 'ComponentGanttToolbarZoom', component: () => import('@/views/gantt/toolbar/zoom/CodeExample.vue') },
        { path: 'custom', name: 'ComponentGanttToolbarCustom', component: () => import('@/views/gantt/toolbar/custom/CodeExample.vue') },
        { path: 'full', name: 'ComponentGanttToolbarFull', component: () => import('@/views/gantt/toolbar/full/CodeExample.vue') },
        { path: 'icon', name: 'ComponentGanttToolbarIcon', component: () => import('@/views/gantt/toolbar/icon/CodeExample.vue') },
        {
          path: 'template',
          component: RouteLayout,
          children: [
            { path: 'buttons', name: 'ComponentGanttToolbarTemplateButtons', component: () => import('@/views/gantt/toolbar/template/buttons/CodeExample.vue') },
            { path: 'buttonPrefix', name: 'ComponentGanttToolbarTemplateButtonPrefix', component: () => import('@/views/gantt/toolbar/template/buttonPrefix/CodeExample.vue') },
            { path: 'buttonSuffix', name: 'ComponentGanttToolbarTemplateButtonSuffix', component: () => import('@/views/gantt/toolbar/template/buttonSuffix/CodeExample.vue') },
            { path: 'tools', name: 'ComponentGanttToolbarTemplateTools', component: () => import('@/views/gantt/toolbar/template/tools/CodeExample.vue') },
            { path: 'toolPrefix', name: 'ComponentGanttToolbarTemplateToolPrefix', component: () => import('@/views/gantt/toolbar/template/toolPrefix/CodeExample.vue') },
            { path: 'toolSuffix', name: 'ComponentGanttToolbarTemplateToolSuffix', component: () => import('@/views/gantt/toolbar/template/toolSuffix/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'custom',
      component: RouteLayout,
      children: [
        { path: 'toolbar', name: 'ComponentGanttCustomsToolbar', component: () => import('@/views/gantt/custom/toolbar/CodeExample.vue') },
        { path: 'modal', name: 'ComponentGanttCustomsModal', component: () => import('@/views/gantt/custom/modal/CodeExample.vue') },
        { path: 'drawer', name: 'ComponentGanttCustomsDrawer', component: () => import('@/views/gantt/custom/drawer/CodeExample.vue') },
        { path: 'maxHeight', name: 'ComponentGanttCustomsMaxHeight', component: () => import('@/views/gantt/custom/maxHeight/CodeExample.vue') }
      ]
    },
    {
      path: 'pager',
      component: RouteLayout,
      children: [
        { path: 'page', name: 'ComponentGanttPagerPage', component: () => import('@/views/gantt/pager/page/CodeExample.vue') },
        { path: 'mockPage', name: 'ComponentGanttPagerMockPage', component: () => import('@/views/gantt/pager/mockPage/CodeExample.vue') },
        { path: 'layouts', name: 'ComponentGanttPagerLayouts', component: () => import('@/views/gantt/pager/layouts/CodeExample.vue') },
        { path: 'start', name: 'ComponentGanttPagerStart', component: () => import('@/views/gantt/pager/start/CodeExample.vue') },
        {
          path: 'template',
          component: RouteLayout,
          children: [
            { path: 'pager', name: 'ComponentGanttPagerTemplatePager', component: () => import('@/views/gantt/pager/template/pager/CodeExample.vue') },
            { path: 'left', name: 'ComponentGanttPagerTemplateLeft', component: () => import('@/views/gantt/pager/template/left/CodeExample.vue') },
            { path: 'right', name: 'ComponentGanttPagerTemplateRight', component: () => import('@/views/gantt/pager/template/right/CodeExample.vue') },
            { path: 'func', name: 'ComponentGanttPagerTemplateFunc', component: () => import('@/views/gantt/pager/template/func/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'permission',
      component: RouteLayout,
      children: [
        { path: 'column', name: 'ComponentGanttPermissionColumn', component: () => import('@/views/gantt/permission/column/CodeExample.vue') },
        { path: 'menu', name: 'ComponentGanttPermissionMenu', component: () => import('@/views/gantt/permission/menu/CodeExample.vue') }
      ]
    },
    {
      path: 'scales',
      component: RouteLayout,
      children: [
        { path: 'default', name: 'ComponentGanttScalesDefault', component: () => import('@/views/gantt/scales/default/CodeExample.vue') },
        { path: 'date', name: 'ComponentGanttScalesDate', component: () => import('@/views/gantt/scales/date/CodeExample.vue') },
        { path: 'yearMonthDate', name: 'ComponentGanttScalesYearMonthDate', component: () => import('@/views/gantt/scales/yearMonthDate/CodeExample.vue') },
        { path: 'yearWeekDate', name: 'ComponentGanttScalesYearWeekDate', component: () => import('@/views/gantt/scales/yearWeekDate/CodeExample.vue') },
        { path: 'quarterMonthDate', name: 'ComponentGanttScalesQuarterMonthDate', component: () => import('@/views/gantt/scales/quarterMonthDate/CodeExample.vue') },
        { path: 'weekDayDate', name: 'ComponentGanttScalesWeekDayDate', component: () => import('@/views/gantt/scales/weekDayDate/CodeExample.vue') },
        { path: 'year', name: 'ComponentGanttScalesYear', component: () => import('@/views/gantt/scales/year/CodeExample.vue') },
        { path: 'yearQuartery', name: 'ComponentGanttScalesYearQuartery', component: () => import('@/views/gantt/scales/yearQuartery/CodeExample.vue') },
        { path: 'yearMonth', name: 'ComponentGanttScalesYearMonth', component: () => import('@/views/gantt/scales/yearMonth/CodeExample.vue') },
        { path: 'monthWeek', name: 'ComponentGanttScalesMonthWeek', component: () => import('@/views/gantt/scales/monthWeek/CodeExample.vue') },
        { path: 'monthDate', name: 'ComponentGanttScalesMonthDate', component: () => import('@/views/gantt/scales/monthDate/CodeExample.vue') },
        { path: 'monthDayDate', name: 'ComponentGanttScalesMonthDayDate', component: () => import('@/views/gantt/scales/monthDayDate/CodeExample.vue') },
        { path: 'dateHour', name: 'ComponentGanttScalesDateHour', component: () => import('@/views/gantt/scales/dateHour/CodeExample.vue') },
        { path: 'hourMinute', name: 'ComponentGanttScalesHourMinute', component: () => import('@/views/gantt/scales/hourMinute/CodeExample.vue') },
        { path: 'minuteSecond', name: 'ComponentGanttScalesMinuteSecond', component: () => import('@/views/gantt/scales/minuteSecond/CodeExample.vue') },
        { path: 'hourToDate', name: 'ComponentGanttScalesHourToDate', component: () => import('@/views/gantt/scales/hourToDate/CodeExample.vue') },
        { path: 'titleFormat', name: 'ComponentGanttScalesTitleFormat', component: () => import('@/views/gantt/scales/titleFormat/CodeExample.vue') },
        { path: 'titleMethod', name: 'ComponentGanttScalesTitleMethod', component: () => import('@/views/gantt/scales/titleMethod/CodeExample.vue') },
        { path: 'headerCellStyle', name: 'ComponentGanttScalesHeaderCellStyle', component: () => import('@/views/gantt/scales/headerCellStyle/CodeExample.vue') },
        {
          path: 'step',
          component: RouteLayout,
          children: [
            { path: 'year', name: 'ComponentGanttScalesStepYear', component: () => import('@/views/gantt/scales/step/year/CodeExample.vue') },
            { path: 'yearQuartery', name: 'ComponentGanttScalesStepYearQuartery', component: () => import('@/views/gantt/scales/step/yearQuartery/CodeExample.vue') },
            { path: 'yearMonth', name: 'ComponentGanttScalesStepYearMonth', component: () => import('@/views/gantt/scales/step/yearMonth/CodeExample.vue') },
            { path: 'monthWeek', name: 'ComponentGanttScalesStepMonthWeek', component: () => import('@/views/gantt/scales/step/monthWeek/CodeExample.vue') },
            { path: 'monthDate', name: 'ComponentGanttScalesStepMonthDate', component: () => import('@/views/gantt/scales/step/monthDate/CodeExample.vue') },
            { path: 'monthDayDate', name: 'ComponentGanttScalesStepMonthDayDate', component: () => import('@/views/gantt/scales/step/monthDayDate/CodeExample.vue') },
            { path: 'dateHour', name: 'ComponentGanttScalesStepDateHour', component: () => import('@/views/gantt/scales/step/dateHour/CodeExample.vue') },
            { path: 'hourMinute', name: 'ComponentGanttScalesStepHourMinute', component: () => import('@/views/gantt/scales/step/hourMinute/CodeExample.vue') },
            { path: 'minuteSecond', name: 'ComponentGanttScalesStepMinuteSecond', component: () => import('@/views/gantt/scales/step/minuteSecond/CodeExample.vue') }
          ]
        },
        {
          path: 'template',
          component: RouteLayout,
          children: [
            { path: 'title', name: 'ComponentGanttScalesTemplateTitle', component: () => import('@/views/gantt/scales/template/title/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'milestone',
      component: RouteLayout,
      children: [
        { path: 'type', name: 'ComponentGanttMilestoneType', component: () => import('@/views/gantt/milestone/type/CodeExample.vue') },
        { path: 'icon', name: 'ComponentGanttMilestoneIcon', component: () => import('@/views/gantt/milestone/icon/CodeExample.vue') },
        { path: 'iconStatus', name: 'ComponentGanttMilestoneIconStatus', component: () => import('@/views/gantt/milestone/iconStatus/CodeExample.vue') },
        { path: 'iconStyle', name: 'ComponentGanttMilestoneIconStyle', component: () => import('@/views/gantt/milestone/iconStyle/CodeExample.vue') }
      ]
    },
    {
      path: 'dimension',
      component: RouteLayout,
      children: [
        { path: 'date', name: 'ComponentGanttDimensionDate', component: () => import('@/views/gantt/dimension/date/CodeExample.vue') },
        { path: 'time', name: 'ComponentGanttDimensionTime', component: () => import('@/views/gantt/dimension/time/CodeExample.vue') }
      ]
    },
    {
      path: 'proxy',
      component: RouteLayout,
      children: [
        { path: 'query', name: 'ComponentGanttProxyQuery', component: () => import('@/views/gantt/proxy/query/CodeExample.vue') },
        { path: 'pager', name: 'ComponentGanttProxyPager', component: () => import('@/views/gantt/proxy/pager/CodeExample.vue') },
        { path: 'manualPager', name: 'ComponentGanttProxyManualPager', component: () => import('@/views/gantt/proxy/manualPager/CodeExample.vue') },
        { path: 'toolbarQuery', name: 'ComponentGanttProxyToolbarQuery', component: () => import('@/views/gantt/proxy/toolbarQuery/CodeExample.vue') },
        { path: 'manualQuery', name: 'ComponentGanttProxyManualQuery', component: () => import('@/views/gantt/proxy/manualQuery/CodeExample.vue') },
        { path: 'sort', name: 'ComponentGanttProxySort', component: () => import('@/views/gantt/proxy/sort/CodeExample.vue') },
        { path: 'manualSort', name: 'ComponentGanttProxyManualSort', component: () => import('@/views/gantt/proxy/manualSort/CodeExample.vue') },
        { path: 'filter', name: 'ComponentGanttProxyFilter', component: () => import('@/views/gantt/proxy/filter/CodeExample.vue') },
        { path: 'form', name: 'ComponentGanttProxyForm', component: () => import('@/views/gantt/proxy/form/CodeExample.vue') },
        { path: 'footer', name: 'ComponentGanttProxyFooter', component: () => import('@/views/gantt/proxy/footer/CodeExample.vue') },
        { path: 'seq', name: 'ComponentGanttProxySeq', component: () => import('@/views/gantt/proxy/seq/CodeExample.vue') },
        { path: 'toolbarDelete', name: 'ComponentGanttProxyToolbarDelete', component: () => import('@/views/gantt/proxy/toolbarDelete/CodeExample.vue') },
        { path: 'manualDelete', name: 'ComponentGanttProxyManualDelete', component: () => import('@/views/gantt/proxy/manualDelete/CodeExample.vue') },
        { path: 'toolbarMark', name: 'ComponentGanttProxyToolbarMark', component: () => import('@/views/gantt/proxy/toolbarMark/CodeExample.vue') },
        { path: 'manualMark', name: 'ComponentGanttProxyManualMark', component: () => import('@/views/gantt/proxy/manualMark/CodeExample.vue') },
        { path: 'toolbarSave', name: 'ComponentGanttProxyToolbarSave', component: () => import('@/views/gantt/proxy/toolbarSave/CodeExample.vue') },
        { path: 'manualSave', name: 'ComponentGanttProxyManualSave', component: () => import('@/views/gantt/proxy/manualSave/CodeExample.vue') }
      ]
    },
    {
      path: 'scroll',
      component: RouteLayout,
      children: [
        { path: 'vertical', name: 'ComponentGanttScrollVertical', component: () => import('@/views/gantt/scroll/vertical/CodeExample.vue') },
        { path: 'tree', name: 'ComponentGanttScrollTree', component: () => import('@/views/gantt/scroll/tree/CodeExample.vue') }
      ]
    },
    {
      path: 'scrollbar',
      component: RouteLayout,
      children: [
        {
          path: 'native',
          component: RouteLayout,
          children: [
            { path: 'barStyle', name: 'ComponentGanttScrollbarNativeBarStyle', component: () => import('@/views/gantt/scrollbar/native/barStyle/CodeExample.vue') },
            { path: 'barPos', name: 'ComponentGanttScrollbarNativeBarPos', component: () => import('@/views/gantt/scrollbar/native/barPos/CodeExample.vue') }
          ]
        },
        {
          path: 'useScrollbar',
          component: RouteLayout,
          children: [
            { path: 'scrollbar', name: 'ComponentGanttScrollbarUseScrollbarScrollbar', component: () => import('@/views/gantt/scrollbar/useScrollbar/scrollbar/CodeExample.vue') },
            { path: 'barWidth', name: 'ComponentGanttScrollbarUseScrollbarBarWidth', component: () => import('@/views/gantt/scrollbar/useScrollbar/barWidth/CodeExample.vue') },
            { path: 'barColor', name: 'ComponentGanttScrollbarUseScrollbarBarColor', component: () => import('@/views/gantt/scrollbar/useScrollbar/barColor/CodeExample.vue') },
            { path: 'position', name: 'ComponentGanttScrollbarUseScrollbarPosition', component: () => import('@/views/gantt/scrollbar/useScrollbar/position/CodeExample.vue') },
            { path: 'autoHide', name: 'ComponentGanttScrollbarUseScrollbarAutoHide', component: () => import('@/views/gantt/scrollbar/useScrollbar/autoHide/CodeExample.vue') },
            { path: 'fluentOverlay', name: 'ComponentGanttScrollbarUseScrollbarFluentOverlay', component: () => import('@/views/gantt/scrollbar/useScrollbar/fluentOverlay/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        { path: 'layout', name: 'ComponentGanttTemplateLayout', component: () => import('@/views/gantt/template/layout/CodeExample.vue') },
        { path: 'taskNowLine', name: 'ComponentGanttTemplateTaskNowLine', component: () => import('@/views/gantt/template/taskNowLine/CodeExample.vue') },
        { path: 'taskBar', name: 'ComponentGanttTemplateTaskBar', component: () => import('@/views/gantt/template/taskBar/CodeExample.vue') },
        { path: 'taskCellTitle', name: 'ComponentGanttTemplateTaskCellTitle', component: () => import('@/views/gantt/template/taskCellTitle/CodeExample.vue') },
        { path: 'taskBarTip', name: 'ComponentGanttTemplateTaskBarTip', component: () => import('@/views/gantt/template/taskBarTip/CodeExample.vue') },
        { path: 'form', name: 'ComponentGanttTemplateForm', component: () => import('@/views/gantt/template/form/CodeExample.vue') },
        { path: 'pager', name: 'ComponentGanttTemplatePager', component: () => import('@/views/gantt/template/pager/CodeExample.vue') },
        { path: 'default', name: 'ComponentGanttTemplateDefault', component: () => import('@/views/gantt/template/default/CodeExample.vue') },
        { path: 'header', name: 'ComponentGanttTemplateHeader', component: () => import('@/views/gantt/template/header/CodeExample.vue') },
        { path: 'footer', name: 'ComponentGanttTemplateFooter', component: () => import('@/views/gantt/template/footer/CodeExample.vue') },
        { path: 'tooltip', name: 'ComponentGanttTemplateTooltip', component: () => import('@/views/gantt/template/tooltip/CodeExample.vue') },
        { path: 'radio', name: 'ComponentGanttTemplateRadio', component: () => import('@/views/gantt/template/radio/CodeExample.vue') },
        { path: 'checkbox', name: 'ComponentGanttTemplateCheckbox', component: () => import('@/views/gantt/template/checkbox/CodeExample.vue') },
        { path: 'filter', name: 'ComponentGanttTemplateFilter', component: () => import('@/views/gantt/template/filter/CodeExample.vue') },
        { path: 'edit', name: 'ComponentGanttTemplateEdit', component: () => import('@/views/gantt/template/edit/CodeExample.vue') },
        { path: 'valid', name: 'ComponentGanttTemplateValid', component: () => import('@/views/gantt/template/valid/CodeExample.vue') }
      ]
    },
    {
      path: 'filter',
      component: RouteLayout,
      children: [
        { path: 'base', name: 'ComponentGanttFilterBase', component: () => import('@/views/gantt/filter/base/CodeExample.vue') },
        { path: 'icon', name: 'ComponentGanttFilterIcon', component: () => import('@/views/gantt/filter/icon/CodeExample.vue') },
        { path: 'footer', name: 'ComponentGanttFilterFooter', component: () => import('@/views/gantt/filter/footer/CodeExample.vue') },
        { path: 'remote', name: 'ComponentGanttFilterRemote', component: () => import('@/views/gantt/filter/remote/CodeExample.vue') },
        { path: 'pager', name: 'ComponentGanttFilterPager', component: () => import('@/views/gantt/filter/pager/CodeExample.vue') },
        { path: 'tree', name: 'ComponentGanttFilterTree', component: () => import('@/views/gantt/filter/tree/CodeExample.vue') },
        { path: 'setFilter', name: 'ComponentGanttFilterSetFilter', component: () => import('@/views/gantt/filter/setFilter/CodeExample.vue') },
        { path: 'manual', name: 'ComponentGanttFilterManual', component: () => import('@/views/gantt/filter/manual/CodeExample.vue') },
        { path: 'iconVisibleMethod', name: 'ComponentGanttFilterIconVisibleMethod', component: () => import('@/views/gantt/filter/iconVisibleMethod/CodeExample.vue') },
        {
          path: 'floating',
          component: RouteLayout,
          children: [
            { path: 'vxe-input', name: 'ComponentGanttFilterFloatingVxeInput', component: () => import('@/views/gantt/filter/floating/vxe-input/CodeExample.vue') },
            { path: 'vxe-number-input', name: 'ComponentGanttFilterFloatingVxeNumberInput', component: () => import('@/views/gantt/filter/floating/vxe-number-input/CodeExample.vue') },
            { path: 'vxe-date-picker', name: 'ComponentGanttFilterFloatingVxeDatePicker', component: () => import('@/views/gantt/filter/floating/vxe-date-picker/CodeExample.vue') },
            { path: 'vxe-date-range-picker', name: 'ComponentGanttFilterFloatingVxeDateRangePicker', component: () => import('@/views/gantt/filter/floating/vxe-date-range-picker/CodeExample.vue') },
            { path: 'vxe-select', name: 'ComponentGanttFilterFloatingVxeSelect', component: () => import('@/views/gantt/filter/floating/vxe-select/CodeExample.vue') },
            { path: 'vxe-tree-select', name: 'ComponentGanttFilterFloatingVxeTreeSelect', component: () => import('@/views/gantt/filter/floating/vxe-tree-select/CodeExample.vue') },
            { path: 'showIcon', name: 'ComponentGanttFilterFloatingShowIcon', component: () => import('@/views/gantt/filter/floating/showIcon/CodeExample.vue') },
            { path: 'position', name: 'ComponentGanttFilterFloatingPosition', component: () => import('@/views/gantt/filter/floating/position/CodeExample.vue') },
            { path: 'full', name: 'ComponentGanttFilterFloatingFull', component: () => import('@/views/gantt/filter/floating/full/CodeExample.vue') },
            { path: 'group', name: 'ComponentGanttFilterFloatingGroup', component: () => import('@/views/gantt/filter/floating/group/CodeExample.vue') },
            { path: 'remote', name: 'ComponentGanttFilterFloatingRemote', component: () => import('@/views/gantt/filter/floating/remote/CodeExample.vue') },
            { path: 'className', name: 'ComponentGanttFilterFloatingClassName', component: () => import('@/views/gantt/filter/floating/className/CodeExample.vue') },
            { path: 'template', name: 'ComponentGanttFilterFloatingTemplate', component: () => import('@/views/gantt/filter/floating/template/CodeExample.vue') }
          ]
        },
        { path: 'transfer', name: 'ComponentGanttFilterTransfer', component: () => import('@/views/gantt/filter/transfer/CodeExample.vue') },
        { path: 'maxHeight', name: 'ComponentGanttFilterMaxHeight', component: () => import('@/views/gantt/filter/maxHeight/CodeExample.vue') },
        {
          path: 'template',
          children: [
            { path: 'filter', name: 'ComponentGanttFilterTemplateFilter', component: () => import('@/views/gantt/filter/template/filter/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'filterRender',
      component: RouteLayout,
      children: [
        { path: 'vxe-input', name: 'ComponentGanttFilterRenderVxeInput', component: () => import('@/views/gantt/filterRender/vxe-input/CodeExample.vue') },
        { path: 'vxe-number-input', name: 'ComponentGanttFilterRenderVxeNumberInput', component: () => import('@/views/gantt/filterRender/vxe-number-input/CodeExample.vue') },
        { path: 'vxe-select', name: 'ComponentGanttFilterRenderVxeSelect', component: () => import('@/views/gantt/filterRender/vxe-select/CodeExample.vue') },
        { path: 'vxe-date-picker', name: 'ComponentGanttFilterRenderVxeDatePicker', component: () => import('@/views/gantt/filterRender/vxe-date-picker/CodeExample.vue') }
      ]
    },
    {
      path: 'filterTemplate',
      component: RouteLayout,
      children: [
        { path: 'vxe-input', name: 'ComponentGanttFilterTemplateVxeInput', component: () => import('@/views/gantt/filterTemplate/vxe-input/CodeExample.vue') },
        { path: 'vxe-select', name: 'ComponentGanttFilterTemplateVxeSelect', component: () => import('@/views/gantt/filterTemplate/vxe-select/CodeExample.vue') }
      ]
    },
    {
      path: 'editRender',
      component: RouteLayout,
      children: [
        { path: 'input', name: 'ComponentGanttEditRenderInput', component: () => import('@/views/gantt/editRender/input/CodeExample.vue') },
        { path: 'select', name: 'ComponentGanttEditRenderSelect', component: () => import('@/views/gantt/editRender/select/CodeExample.vue') },
        { path: 'vxe-input', name: 'ComponentGanttEditRenderVxeInput', component: () => import('@/views/gantt/editRender/vxe-input/CodeExample.vue') },
        { path: 'vxe-number-input', name: 'ComponentGanttEditRenderVxeNumberInput', component: () => import('@/views/gantt/editRender/vxe-number-input/CodeExample.vue') },
        { path: 'vxe-icon-picker', name: 'ComponentGanttEditRenderVxeIconPicker', component: () => import('@/views/gantt/editRender/vxe-icon-picker/CodeExample.vue') },
        { path: 'vxe-color-picker', name: 'ComponentGanttEditRenderVxeColorPicker', component: () => import('@/views/gantt/editRender/vxe-color-picker/CodeExample.vue') },
        { path: 'vxe-date-picker', name: 'ComponentGanttEditRenderVxeDatePicker', component: () => import('@/views/gantt/editRender/vxe-date-picker/CodeExample.vue') },
        { path: 'vxe-date-range-picker', name: 'ComponentGanttEditRenderVxeDateRangePicker', component: () => import('@/views/gantt/editRender/vxe-date-range-picker/CodeExample.vue') },
        { path: 'vxe-select', name: 'ComponentGanttEditRenderVxeSelect', component: () => import('@/views/gantt/editRender/vxe-select/CodeExample.vue') },
        { path: 'vxe-tree-select', name: 'ComponentGanttEditRenderVxeTreeSelect', component: () => import('@/views/gantt/editRender/vxe-tree-select/CodeExample.vue') },
        { path: 'vxe-cascader', name: 'ComponentGanttEditRenderVxeCascader', component: () => import('@/views/gantt/editRender/vxe-cascader/CodeExample.vue') },
        { path: 'vxe-table-select', name: 'ComponentGanttEditRenderVxeTableSelect', component: () => import('@/views/gantt/editRender/vxe-table-select/CodeExample.vue') },
        { path: 'events', name: 'ComponentGanttEditRenderEvents', component: () => import('@/views/gantt/editRender/events/CodeExample.vue') },
        { path: 'beforeEdit', name: 'ComponentGanttEditRenderBeforeEdit', component: () => import('@/views/gantt/editRender/beforeEdit/CodeExample.vue') },
        { path: 'enabled', name: 'ComponentGanttEditRenderEnabled', component: () => import('@/views/gantt/editRender/enabled/CodeExample.vue') },
        { path: 'disableEdit', name: 'ComponentGanttEditRenderDisableEdit', component: () => import('@/views/gantt/editRender/disableEdit/CodeExample.vue') },
        { path: 'readonly', name: 'ComponentGanttEditRenderReadonly', component: () => import('@/views/gantt/editRender/readonly/CodeExample.vue') },
        {
          path: 'customRenser',
          component: RouteLayout,
          children: [
            { path: 'myInput', name: 'ComponentGanttEditRenderCustomRenserMyInput', component: () => import('@/views/gantt/editRender/customRenser/myInput/CodeExample.vue') },
            { path: 'mixLabel', name: 'ComponentGanttEditRenderCustomRenserMixLabel', component: () => import('@/views/gantt/editRender/customRenser/mixLabel/CodeExample.vue') }
          ]
        }
      ]
    },
    {
      path: 'editTemplate',
      component: RouteLayout,
      children: [
        { path: 'input', name: 'ComponentGanttEditTemplateInput', component: () => import('@/views/gantt/editTemplate/input/CodeExample.vue') },
        { path: 'select', name: 'ComponentGanttEditTemplateSelect', component: () => import('@/views/gantt/editTemplate/select/CodeExample.vue') },
        { path: 'vxe-button', name: 'ComponentGanttEditTemplateVxeButton', component: () => import('@/views/gantt/editTemplate/vxe-button/CodeExample.vue') },
        { path: 'vxe-input', name: 'ComponentGanttEditTemplateVxeInput', component: () => import('@/views/gantt/editTemplate/vxe-input/CodeExample.vue') },
        { path: 'vxe-number-input', name: 'ComponentGanttEditTemplateVxeNumberInput', component: () => import('@/views/gantt/editTemplate/vxe-number-input/CodeExample.vue') },
        { path: 'vxe-icon-picker', name: 'ComponentGanttEditTemplateVxeIconPicker', component: () => import('@/views/gantt/editTemplate/vxe-icon-picker/CodeExample.vue') },
        { path: 'vxe-date-picker', name: 'ComponentGanttEditTemplateVxeDatePicker', component: () => import('@/views/gantt/editTemplate/vxe-date-picker/CodeExample.vue') },
        { path: 'vxe-date-range-picker', name: 'ComponentGanttEditTemplateVxeDateRangePicker', component: () => import('@/views/gantt/editTemplate/vxe-date-range-picker/CodeExample.vue') },
        { path: 'vxe-select', name: 'ComponentGanttEditTemplateVxeSelect', component: () => import('@/views/gantt/editTemplate/vxe-select/CodeExample.vue') },
        { path: 'vxe-tree-select', name: 'ComponentGanttEditTemplateVxeTreeSelect', component: () => import('@/views/gantt/editTemplate/vxe-tree-select/CodeExample.vue') },
        { path: 'vxe-cascader', name: 'ComponentGanttEditTemplateVxeCascader', component: () => import('@/views/gantt/editTemplate/vxe-cascader/CodeExample.vue') },
        { path: 'vxe-table-select', name: 'ComponentGanttEditTemplateVxeTableSelect', component: () => import('@/views/gantt/editTemplate/vxe-table-select/CodeExample.vue') },
        { path: 'vxe-pulldown', name: 'ComponentGanttEditTemplateVxePulldown', component: () => import('@/views/gantt/editTemplate/vxe-pulldown/CodeExample.vue') },
        { path: 'vxe-modal', name: 'ComponentGanttEditTemplateVxeModal', component: () => import('@/views/gantt/editTemplate/vxe-modal/CodeExample.vue') },
        { path: 'vxe-drawer', name: 'ComponentGanttEditTemplateVxeDrawer', component: () => import('@/views/gantt/editTemplate/vxe-drawer/CodeExample.vue') },
        { path: 'beforeEdit', name: 'ComponentGanttEditTemplateBeforeEdit', component: () => import('@/views/gantt/editTemplate/beforeEdit/CodeExample.vue') },
        { path: 'disableEdit', name: 'ComponentGanttEditTemplateDisableEdit', component: () => import('@/views/gantt/editTemplate/disableEdit/CodeExample.vue') }
      ]
    },
    {
      path: 'events',
      component: RouteLayout,
      children: [
        { path: 'ready', name: 'ComponentGanttEventsReady', component: () => import('@/views/gantt/events/ready/CodeExample.vue') },
        { path: 'rendered', name: 'ComponentGanttEventsRendered', component: () => import('@/views/gantt/events/rendered/CodeExample.vue') },
        { path: 'click', name: 'ComponentGanttEventsClick', component: () => import('@/views/gantt/events/click/CodeExample.vue') },
        { path: 'scroll', name: 'ComponentGanttEventsScroll', component: () => import('@/views/gantt/events/scroll/CodeExample.vue') }
      ]
    },
    {
      path: 'other',
      component: RouteLayout,
      children: [
        { path: 'productPlan', name: 'ComponentGanttOtherProductPlan', component: () => import('@/views/gantt/other/productPlan/CodeExample.vue') },
        { path: 'multiBar', name: 'ComponentGanttOtherMultiBar', component: () => import('@/views/gantt/other/multiBar/CodeExample.vue') },
        { path: 'multiSubBar', name: 'ComponentGanttOtherMultiSubBar', component: () => import('@/views/gantt/other/multiSubBar/CodeExample.vue') },
        { path: 'doubleBar', name: 'ComponentGanttOtherDoubleBar', component: () => import('@/views/gantt/other/doubleBar/CodeExample.vue') },
        { path: 'scrollTo', name: 'ComponentGanttOtherScrollTo', component: () => import('@/views/gantt/other/scrollTo/CodeExample.vue') }
      ]
    }
  ]
}
