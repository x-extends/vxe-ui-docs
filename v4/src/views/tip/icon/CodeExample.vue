<template>
  <div>
    <CodeLight path="tip/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tipIcon')">
          <div>用于在页面中显示各种提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tip/icon/Demo2">
      <template #tip>
        <!--图标显隐-->
        <vxe-tip status="primary" :title="$t('app.compTips.tipIconD21')">
          <div>通过 <ApiLink name="tip" prop="show-icon" /> 控制图标显示隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
