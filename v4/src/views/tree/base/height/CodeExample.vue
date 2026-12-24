<template>
  <div>
    <CodeLight path="tree/base/height/Demo1">
      <template #tip>
        <!--高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseHeight')">
          <div>通过 <ApiLink name="tree" prop="height" /> 设置树组件的高度，节点内容超出高度范围时会在内部滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
