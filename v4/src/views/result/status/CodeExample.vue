<template>
  <div>
    <CodeLight path="result/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.resultStatus')">
          <div>通过 <ApiLink name="result" prop="status" /> 设置状态颜色，可选 primary、success、info、warning、error，影响图标颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
