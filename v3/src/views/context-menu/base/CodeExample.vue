<template>
  <div>
    <CodeLight path="context-menu/base/Demo1">
      <template #tip>
        <!--菜单配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.contextMenuBase')">
          <div>通过 <ApiLink name="context-menu" prop="options" /> 配置菜单选项，通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="children" /> 最多支持二级菜单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
