<template>
  <div>
    <CodeLight path="pulldown/selectUser/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现人员选择">
          使用 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" q="trigger" prop="trigger" /> 设置点击触发，配合 <ApiLink name="pulldown" prop="show-popup-shadow" /> 显示面板阴影，下拉内容通过 dropdown 插槽自定义实现人员选择
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
