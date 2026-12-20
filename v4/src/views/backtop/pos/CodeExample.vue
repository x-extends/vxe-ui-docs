<template>
  <div>
    <CodeLight path="backtop/pos/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义位置">
          <div>通过 <ApiLink name="backtop" prop="right" /> 和 <ApiLink name="backtop" prop="bottom" /> 自定义位置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/pos/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="定位模式">
          <div>通过 <ApiLink name="backtop" prop="position" /> 设置定位模式，fixed 相对浏览器窗口定位，默认为 absolute 相对容器定位</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
