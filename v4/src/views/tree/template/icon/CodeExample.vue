<template>
  <div>
    <CodeLight path="tree/template/icon/Demo1">
      <template #tip>
        <!--自定义图标模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTemplateIcon')">
          <div>通过 icon 插槽自定义节点展开/收起图标，示例中根据 isExpand 参数分别显示减号与加号图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
