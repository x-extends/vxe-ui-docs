<template>
  <div>
    <CodeLight path="list/base/padding/Demo1">
      <template #tip>
        <!--内边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBasePadding')">
          <div>开启 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="padding" /> 后，列表项会显示内边距，内容不再紧贴边缘，行与行之间的布局更宽松</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
