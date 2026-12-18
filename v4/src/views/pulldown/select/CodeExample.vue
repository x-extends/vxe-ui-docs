<template>
  <div>
    <CodeLight path="pulldown/select/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现可搜索的下拉选择">
          使用 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" q="trigger" prop="trigger" /> 设置触发方式与 <ApiLink name="pulldown" prop="show-popup-shadow" /> 显示面板阴影，配合 <ApiLink name="pulldown" prop="model-value" /> 控制面板展开，下拉内容通过 dropdown 插槽自定义实现搜索选择
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
