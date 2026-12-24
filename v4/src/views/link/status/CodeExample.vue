<template>
  <div>
    <CodeLight path="link/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkStatus')">
          <div>通过 <ApiLink name="link" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
