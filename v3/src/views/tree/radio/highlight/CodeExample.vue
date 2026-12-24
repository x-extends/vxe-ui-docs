<template>
  <div>
    <CodeLight path="tree/radio/highlight/Demo1">
      <template #tip>
        <!--高亮选中节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRadioHighlight')">
          <div>通过 <ApiLink name="tree" prop="radio-config" />.<ApiLink name="tree" prop="highlight" /> 高亮选中节点所在行，示例中默认选中了节点3</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
