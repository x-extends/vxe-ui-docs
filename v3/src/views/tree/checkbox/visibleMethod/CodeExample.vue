<template>
  <div>
    <CodeLight path="tree/checkbox/visibleMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示隐藏复选框">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="visibleMode" /> 设置复选框是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/checkbox/visibleMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义方法">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="visibleMethod" /> 自定义复选框是否显示，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
