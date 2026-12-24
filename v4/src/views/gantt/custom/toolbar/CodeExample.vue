<template>
  <div>
    <CodeLight path="gantt/custom/toolbar/Demo1">
      <template #tip>
        <!--使用工具栏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCustomsToolbar')">
          <div>通过设置 <ApiLink name="gantt" prop="toolbar-config" />.<ApiLink name="gantt" prop="custom" /> 启用列个性化设置功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/custom/toolbar/Demo2">
      <template #tip>
        <!--分组列头-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCustomsToolbarD21')">
          <div>通过 <ApiLink name="gantt" prop="custom-config" />.<ApiLink name="gantt" prop="immediate" /> 让个性化设置实时生效，支持分组列头调整</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
