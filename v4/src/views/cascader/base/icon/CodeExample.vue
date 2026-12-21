<template>
  <div>
    <CodeLight path="cascader/base/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderBaseIcon')">
          <div>通过 <ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="iconOpen" />、<ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="iconClose" /> 自定义展开与收起状态的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
