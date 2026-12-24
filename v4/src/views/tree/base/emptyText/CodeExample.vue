<template>
  <div>
    <CodeLight path="tree/base/emptyText/Demo1">
      <template #tip>
        <!--空数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseEmptyText')">
          <div>通过 <ApiLink name="tree" prop="empty-text" /> 来自定义空数据的显示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
