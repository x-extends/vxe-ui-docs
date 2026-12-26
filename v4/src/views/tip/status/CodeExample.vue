<template>
  <div>
    <CodeLight path="tip/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tipStatus')">
          <div>通过 <ApiLink name="tip" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
