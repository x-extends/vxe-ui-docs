<template>
  <div>
    <CodeLight path="cascader/radio/trigger/Demo1">
      <template #tip>
        <!--选中子节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderRadioTrigger')">
          <div>通过 <ApiLink name="cascader" prop="radio-config" />.<ApiLink name="cascader" prop="visibleMode" /> 和 <ApiLink name="cascader" prop="radio-config" />.<ApiLink name="cascader" prop="checkMode" /> 设置仅最后一级节点显示单选框并可选中</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="cascader/radio/trigger/Demo2">
      <template #tip>
        <!--自定义单选框-->
        <vxe-tip status="primary" :title="$t('app.compTips.cascaderRadioTriggerD21')">
          <div>通过 <ApiLink name="cascader" prop="radio-config" />.<ApiLink name="cascader" prop="visibleMethod" /> 自定义单选框是否显示，通过 <ApiLink name="cascader" prop="radio-config" />.<ApiLink name="cascader" prop="checkMethod" /> 自定义是否可选中，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
