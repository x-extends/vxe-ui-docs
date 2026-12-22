<template>
  <div>
    <CodeLight path="drawer/base/Demo1">
      <template #tip>
        <!--自定义弹出方向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.drawerBase')">
          <div>演示 <ApiLink name="drawer" /> 的抽屉</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
