<template>
  <div>
    <CodeLight path="rate/disabled/Demo1">
      <template #tip>
        <!--禁用状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateDisabled')">
          <div>通过 <ApiLink name="rate" prop="disabled" /> 禁用评分组件，评分不能点击修改</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
