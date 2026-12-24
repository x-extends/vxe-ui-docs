<template>
  <div>
    <CodeLight path="steps/value/Demo1">
      <template #tip>
        <!--绑定值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.stepsValue')">
          <div>通过 v-model 绑定当前进度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="steps/value/Demo2">
      <template #tip>
        <!--步骤序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.stepsValueD21')">
          <div>通过 <ApiLink name="steps" prop="show-number" /> 显示步骤序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="steps/value/Demo3">
      <template #tip>
        <!--状态图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.stepsValueD31')">
          <div>通过 <ApiLink name="steps" prop="show-icon" /> 显示状态图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
