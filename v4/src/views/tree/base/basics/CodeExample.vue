<template>
  <div>
    <CodeLight path="tree/base/basics/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseBasics')">
          <div>通过 <ApiLink name="tree" prop="data" /> 设置树数据，示例数据为带有父子层级字段的平级列表，开启 <ApiLink name="tree" prop="transform" /> 后自动转换为树形结构</div>
          <div>通过按钮分别调用 <ApiLink name="tree" prop="setExpandByNodeId" />、<ApiLink name="tree" prop="setAllExpandNode" />、<ApiLink name="tree" prop="getExpandNodeIds" /> 方法，展开与关闭节点 3、展开与关闭所有节点、获取已展开的节点主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
