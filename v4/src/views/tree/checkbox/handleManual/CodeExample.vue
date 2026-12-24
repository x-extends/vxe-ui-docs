<template>
  <div>
    <CodeLight path="tree/checkbox/handleManual/Demo1">
      <template #tip>
        <!--手动操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxHandleManual')">
          <div>直接修改绑定的变量就可以双向同步</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/checkbox/handleManual/Demo2">
      <template #tip>
        <!--调用方法-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeCheckboxHandleManualD21')">
          <div>通过调用树实例的方法操作复选状态，示例中调用 <ApiLink name="tree" prop="setCheckboxByNodeId" /> 按主键选中与取消、<ApiLink name="tree" prop="setAllCheckboxNode" /> 全选与取消所有、<ApiLink name="tree" prop="getCheckboxNodeIds" /> 获取已选主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
