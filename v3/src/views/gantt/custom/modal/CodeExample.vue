<template>
  <div>
    <CodeLight path="gantt/custom/modal/Demo1">
      <template #tip>
        <!--窗口模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCustomsModal')">
          <div>通过设置 <ApiLink name="gantt" prop="custom-config" />.<ApiLink name="gantt" prop="mode" />='modal' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/custom/modal/Demo2">
      <template #tip>
        <!--分组列头-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCustomsModalD21')">
          <div>通过 <ApiLink name="gantt" prop="custom-config" /> 开启弹窗模式并设置 <ApiLink name="gantt" prop="immediate" />，支持分组列头的个性化调整</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
