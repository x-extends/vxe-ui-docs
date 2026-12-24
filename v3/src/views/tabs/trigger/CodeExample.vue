<template>
  <div>
    <CodeLight path="tabs/trigger/Demo1">
      <template #tip>
        <!--页签触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsRoundTrigger')">
          <div>默认点击页签会自动切换，对于某些情况下不希望被点击时，通过设置 <ApiLink name="tabs" prop="trigger" />=manual 手动模式可以自定义控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
