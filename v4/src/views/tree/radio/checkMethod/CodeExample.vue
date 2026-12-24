<template>
  <div>
    <CodeLight path="tree/radio/checkMethod/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRadioCheckMethod')">
          <div>通过 <ApiLink name="tree" prop="radio-config" />.<ApiLink name="tree" prop="checkMode" /> 设置单选框是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/radio/checkMethod/Demo2">
      <template #tip>
        <!--自定义判断-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeRadioCheckMethodD21')">
          <div>通过 <ApiLink name="tree" prop="radio-config" />.<ApiLink name="tree" prop="checkMethod" /> 自定义单选框是否允许被选择，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
