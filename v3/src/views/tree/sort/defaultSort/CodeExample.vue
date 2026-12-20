<template>
  <div>
    <CodeLight path="tree/sort/defaultSort/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="排序">
          <div>通过 <ApiLink name="tree" prop="sort-config" />.<ApiLink name="tree" prop="defaultSort" /> 来配置默认排序，示例中默认按 title 升序，通过按钮动态切换升序与倒序</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>排序功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
