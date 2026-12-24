<template>
  <div>
    <CodeLight path="gantt/custom/drawer/Demo1">
      <template #tip>
        <!--抽屉模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCustomsDrawer')">
          <div>通过设置 <ApiLink name="gantt" prop="custom-config" />.<ApiLink name="gantt" prop="mode" />='drawer' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
