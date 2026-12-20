<template>
  <div>
    <CodeLight path="backtop/content/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="文字">
          <div>通过 <ApiLink name="backtop" prop="content" /> 自定义按钮显示的文字</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/content/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="不显示图标">
          <div>通过 <ApiLink name="backtop" prop="show-icon" /> 控制是否显示图标，示例中设置为 false 不显示图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/content/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="不显示文字">
          <div>通过 <ApiLink name="backtop" prop="show-content" /> 控制是否显示文字内容，默认为 true，示例中设置为 false 不显示文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
