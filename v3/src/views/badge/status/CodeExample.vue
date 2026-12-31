<template>
  <div>
    <CodeLight path="badge/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeStatus')">
          <div>通过 <ApiLink name="badge" prop="status" /> 设置徽标的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
