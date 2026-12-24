<template>
  <div>
    <CodeLight path="tree/other/treeTransfer/Demo1">
      <template #tip>
        <!--实现树穿梭框选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeOtherTreeTransfer')">
          <div>实现树穿梭框选择，通过 <ApiLink name="tree" prop="show-checkbox" /> 勾选节点后点击按钮调用 <ApiLink name="tree" prop="getCheckboxRecords" />、<ApiLink name="tree" prop="clearCheckboxNode" />、<ApiLink name="tree" prop="remove" />、<ApiLink name="tree" prop="insertAt" /> 方法实现两棵树之间的节点穿梭</div>
          <div>通过 <ApiLink name="tree" prop="getRecordset" />、<ApiLink name="tree" prop="getFullData" /> 方法获取新增、删除与现有的数据</div>
          <div>也支持通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="isCrossTreeDrag" /> 跨树直接拖拽</div>
        </vxe-tip>
        <!--跨树拖拽-->
        <vxe-tip status="error" :title="$t('app.compTips.treeOtherTreeTransferD12')">
          <div>跨树拖拽需要确保数据主键不重复，通过 <ApiLink name="tree" prop="key-field" /> 指定主键字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
