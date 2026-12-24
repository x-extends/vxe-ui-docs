<template>
  <div>
    <CodeLight path="steps/options/Demo1">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.stepsOptions')">
          <div>通过 <ApiLink name="steps" prop="options" /> 配置列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
