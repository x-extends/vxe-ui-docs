<template>
  <div>
    <CodeLight path="drawer/wh/Demo1">
      <template #tip>
        <!--宽度与高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.drawerWH')">
          <div>通过 <ApiLink name="drawer" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
