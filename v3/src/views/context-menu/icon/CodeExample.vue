<template>
  <div>
    <CodeLight path="context-menu/icon/Demo1">
      <template #tip>
        <!--前缀与后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.contextMenuIcon')">
          <div>通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="prefixConfig" /> | <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="prefixIcon" /> 配置菜单前缀</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="context-menu/icon/Demo2">
      <template #tip>
        <!--配置后缀-->
        <vxe-tip status="primary" :title="$t('app.compTips.contextMenuIconD21')">
          <div>通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="suffixConfig" /> 配置菜单后缀</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
