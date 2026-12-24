<template>
  <div>
    <CodeLight path="text/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textStatus')">
          <div>演示 <ApiLink name="text" /> 的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
