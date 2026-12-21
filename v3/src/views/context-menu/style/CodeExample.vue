<template>
  <div>
    <CodeLight path="context-menu/style/Demo1">
      <template #tip>
        <!--自定义样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.contextMenuStyle')">
          <div>通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="className" /> 来给菜单选项附加 className</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
