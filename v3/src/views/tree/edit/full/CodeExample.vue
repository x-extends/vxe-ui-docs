<template>
  <div>
    <CodeLight path="tree/edit/full/Demo1">
      <template #tip>
        <!--增删操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeEditFull')">
          <div>实现增加、删除节点操作，示例中通过按钮分别调用 <ApiLink name="tree" prop="insert" />、<ApiLink name="tree" prop="insertAt" />、<ApiLink name="tree" prop="insertNextAt" />、<ApiLink name="tree" prop="insertChild" /> 方法在顶部、底部、当前节点、下一行、子节点插入新节点，插入子节点后调用 <ApiLink name="tree" prop="setExpandNode" /> 方法展开该节点</div>
          <div>调用 <ApiLink name="tree" prop="remove" /> 方法临时删除节点，调用 <ApiLink name="tree" prop="getInsertRecords" />、<ApiLink name="tree" prop="getRemoveRecords" /> 方法获取新增与删除的记录</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
