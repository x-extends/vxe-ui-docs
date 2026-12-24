<template>
  <div>
    <CodeLight path="steps/showIcon/Demo1">
      <template #tip>
        <!--显示状态图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.stepsShowIcon')">
          <div>通过 <ApiLink name="steps" prop="show-icon" /> 和 <ApiLink name="steps" prop="show-number" /> 显示状态图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
