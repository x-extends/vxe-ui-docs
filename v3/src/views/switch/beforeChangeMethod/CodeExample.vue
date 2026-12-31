<template>
  <div>
    <CodeLight path="switch/beforeChangeMethod/Demo1">
      <template #tip>
        <!--切换前拦截-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchBeforeChangeMethod')">
          <div>通过 <ApiLink name="switch" prop="before-change-method" /> 在切换前进行拦截，返回 false 或 Promise.resolve(false) 时阻止切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
