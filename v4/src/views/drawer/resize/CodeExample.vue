<template>
  <div>
    <CodeLight path="drawer/resize/Demo1">
      <template #tip>
        <!--拖拽调整大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.drawerResize')">
          <div>通过 <ApiLink name="drawer" prop="resize" /> 设置可调整尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
