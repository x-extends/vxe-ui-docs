<template>
  <div>
    <CodeLight path="tooltip/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tooltipTrigger')">
          <div>默认 Hover 触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tooltip/trigger/Demo2">
      <template #tip>
        <!--点击触发-->
        <vxe-tip status="primary" :title="$t('app.compTips.tooltipTriggerD21')">
          <div>通过 <ApiLink name="tooltip" prop="trigger" /> 设置触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
