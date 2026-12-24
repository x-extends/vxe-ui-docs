<template>
  <div>
    <CodeLight path="tree/line/indent/Demo1">
      <template #tip>
        <!--节点缩进-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLineIndent')">
          <div>通过 <ApiLink name="tree" prop="show-line" /> 开启连接线后，通过 css 变量来全局设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/line/indent/Demo2">
      <template #tip>
        <!--节点缩进配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeLineIndentD21')">
          <div>配合 <ApiLink name="tree" prop="indent" /> 来设置节点缩进</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
