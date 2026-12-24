<template>
  <div>
    <CodeLight path="steps/type/Demo1">
      <template #tip>
        <!--简化样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.stepsType')">
          <div>通过 <ApiLink name="steps" prop="type" /> 设置简化样式的步骤条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
