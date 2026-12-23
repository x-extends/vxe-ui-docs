<template>
  <div>
    <CodeLight path="icon/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconStatus')">
          <div>通过 <ApiLink name="icon" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
