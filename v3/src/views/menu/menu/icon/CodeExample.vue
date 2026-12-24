<template>
  <div>
    <CodeLight path="menu/menu/icon/Demo1">
      <template #tip>
        <!--前缀与后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuMenuIcon')">
          <div>通过 <ApiLink name="menu" prop="menu-config" />.<ApiLink name="menu" prop="options" />.<ApiLink name="menu" prop="prefixIcon" /> | <ApiLink name="menu" prop="suffixIcon" /> 来配置前缀与后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
