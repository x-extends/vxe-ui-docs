<template>
  <div>
    <CodeLight path="tree/checkbox/checkMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="禁用选择">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="checkMode" /> 设置复选框是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/checkbox/checkMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义方法">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="checkMethod" /> 自定义复选框是否允许被选择，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
