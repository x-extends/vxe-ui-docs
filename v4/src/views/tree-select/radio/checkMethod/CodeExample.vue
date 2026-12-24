<template>
  <div>
    <CodeLight path="tree-select/radio/checkMethod/Demo1">
      <template #tip>
        <!--是否禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectRadioCheckMethod')">
          <div>通过 <ApiLink name="tree-select" prop="radio-config" />.<ApiLink name="tree-select" prop="checkMethod" /> 来控制是否允许勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
