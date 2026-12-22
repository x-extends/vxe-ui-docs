<template>
  <div>
    <CodeLight path="drawer/button/Demo1">
      <template #tip>
        <!--操作按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.drawerButton')">
          <div>显示确认按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="drawer/button/Demo2">
      <template #tip>
        <!--显示取消按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.drawerButtonD21')">
          <div>演示 <ApiLink name="drawer" /> 的显示取消按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="drawer/button/Demo3">
      <template #tip>
        <!--不显示关闭按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.drawerButtonD31')">
          <div>演示 <ApiLink name="drawer" /> 的不显示关闭按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
