<template>
  <div>
    <CodeLight path="tree/checkbox/checkMethod/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxCheckMethod')">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="checkMode" /> 设置复选框是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/checkbox/checkMethod/Demo2">
      <template #tip>
        <!--自定义方法-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeCheckboxCheckMethodD21')">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="checkMethod" /> 自定义复选框是否允许被选择，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
