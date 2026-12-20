<template>
  <div>
    <CodeLight path="form/basics/validate/theme/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="错误提示样式">
          <div>通过设置 <ApiLink name="grid" prop="valid-config" />.<ApiLink name="grid" prop="theme" />='beautify' 设置为高亮样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/validate/theme/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="带边框样式">
          <div>通过 <ApiLink name="form" prop="border" /> 开启边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
