<template>
  <div>
    <CodeLight path="gantt/toolbar/zoom/Demo1">
      <template #tip>
        <!--最大化显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttToolbarZoom')">
          <div>通过 <ApiLink name="gantt" prop="toolbar-config" /> 配置工具栏按钮，使用内置 code <code>zoom</code> 最大化甘特图</div>
        </vxe-tip>
        <!--最大化显示-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttToolbarZoomD12')">
          <div>内置 code 功能：zoom 最大化</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
