<template>
  <div>
    <CodeLight path="list/base/hover/Demo1">
      <template #tip>
        <!--高亮行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseHover')">
          <div>开启 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="isHover" /> 后，当鼠标移到列表项上时会高亮显示当前行，便于区分正在悬浮查看的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
