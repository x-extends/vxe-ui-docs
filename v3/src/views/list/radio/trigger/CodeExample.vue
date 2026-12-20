<template>
  <div>
    <CodeLight path="list/radio/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>设置 <ApiLink name="list" prop="radio-config" />.<ApiLink name="list" prop="trigger" /> 为 row 后，点击整行即可选中该行，无需精确点击单选框，示例中同时开启了 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="isHover" /> 便于区分悬浮的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
