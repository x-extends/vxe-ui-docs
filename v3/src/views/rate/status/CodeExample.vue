<template>
  <div>
    <CodeLight path="rate/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rateStatus')">
          <div>通过 <ApiLink name="rate" prop="status" /> 设置评分组件的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
