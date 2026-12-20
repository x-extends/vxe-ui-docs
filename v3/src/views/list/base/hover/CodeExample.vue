<template>
  <div>
    <CodeLight path="list/base/hover/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="鼠标悬浮高亮行">
          <div>开启 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="isHover" /> 后，当鼠标移到列表项上时会高亮显示当前行，便于区分正在悬浮查看的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
