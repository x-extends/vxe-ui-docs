<template>
  <div>
    <CodeLight path="upload/file/moreBtn/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="缩略模式，显示更多">
          <div>对于某些场景中，可能不需要全部展示出来，可以通过 <ApiLink name="upload" prop="more-config" />.<ApiLink name="upload" prop="maxCount" /> 指定显示数量，通过更多按钮来显示全部</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/file/moreBtn/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="只读模式">
          <div>通过 <ApiLink name="upload" prop="readonly" /> 开启只读状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/file/moreBtn/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="显示横向布局">
          <div>演示 <ApiLink name="upload" /> 的显示横向布局</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/file/moreBtn/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="精简模式">
          <div>演示 <ApiLink name="upload" /> 的精简模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
