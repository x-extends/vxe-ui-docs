<template>
  <div>
    <CodeLight path="switch/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchStatus')">
          <div>通过 <ApiLink name="switch" prop="status" /> 设置开关的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
