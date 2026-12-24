<template>
  <div>
    <CodeLight path="steps/showNum/Demo1">
      <template #tip>
        <!--显示步骤序号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.stepsShowNum')">
          <div>通过 <ApiLink name="steps" prop="show-number" /> 显示步骤序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
