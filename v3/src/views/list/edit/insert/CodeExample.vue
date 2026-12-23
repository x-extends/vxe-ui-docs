<template>
  <div>
    <CodeLight path="list/edit/insert/Demo1">
      <template #tip>
        <!--新增行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listEditInsert')">
          <div>通过调用 <ApiLink name="list" prop="insert" />、<ApiLink name="list" prop="insertAt" />、<ApiLink name="list" prop="insertNextAt" /> 方法新增临时行，示例中 insert 在顶部插入，insertAt 在底部或当前行位置插入，insertNextAt 在当前行的下一行插入，点击获取新增按钮查看新增的行数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
