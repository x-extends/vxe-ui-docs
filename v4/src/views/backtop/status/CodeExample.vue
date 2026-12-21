<template>
  <div>
    <CodeLight path="backtop/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopStatus')">
          <div>通过 <ApiLink name="backtop" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
