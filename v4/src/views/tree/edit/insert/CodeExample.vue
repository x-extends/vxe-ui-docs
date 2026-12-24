<template>
  <div>
    <CodeLight path="tree/edit/insert/Demo1">
      <template #tip>
        <!--新增节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeEditInsert')">
          <div>通过调用 <ApiLink name="tree" prop="insert" />、<ApiLink name="tree" prop="insertAt" />、<ApiLink name="tree" prop="insertNextAt" />、<ApiLink name="tree" prop="insertChild" /> 方法新增临时节点，示例中通过按钮分别实现顶部、底部、当前节点、下一行、子节点插入</div>
          <div>插入子节点后调用 <ApiLink name="tree" prop="setExpandNode" /> 方法展开该节点，调用 <ApiLink name="tree" prop="getInsertRecords" /> 方法获取新增的记录</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.treeEditInsertD12')">
          <div>插入临时节点只支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
