<template>
  <div>
    <CodeLight path="tree/line/width/Demo1">
      <template #tip>
        <!--线宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLineWidth')">
          <div>通过 <ApiLink name="tree" prop="show-line" /> 开启连接线后，通过 css 变量来全局设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
