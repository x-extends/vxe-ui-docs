<template>
  <div>
    <CodeLight path="form-design/menu/basics/Demo1">
      <template #tip>
        <!--右键菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignMenuBasics')">
          <div>通过 <ApiLink name="form-design" prop="menu-config" />.<ApiLink name="form-design" prop="options" /> 来配置右键菜单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
