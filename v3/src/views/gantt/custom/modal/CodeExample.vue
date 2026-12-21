<template>
  <div>
    <CodeLight path="gantt/custom/modal/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="弹窗模式">
          <div>通过设置 <ApiLink name="gantt" prop="custom-config" />.<ApiLink name="gantt" prop="mode" />='modal' 启用窗口模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/custom/modal/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组列头">
          <div>通过 <ApiLink name="gantt" prop="custom-config" /> 开启弹窗模式并设置 <ApiLink name="gantt" prop="immediate" />，支持分组列头的个性化调整</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
