<template>
  <div>
    <CodeLight path="steps/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.stepsStatus')">
          <div>通过 <ApiLink name="steps" prop="status" /> 自定义每个步骤的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="steps/status/Demo2">
      <template #tip>
        <!--步骤序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.stepsStatusD21')">
          <div>通过 <ApiLink name="steps" prop="show-number" /> 显示步骤序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="steps/status/Demo3">
      <template #tip>
        <!--状态图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.stepsStatusD31')">
          <div>通过 <ApiLink name="steps" prop="show-icon" /> 显示状态图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
