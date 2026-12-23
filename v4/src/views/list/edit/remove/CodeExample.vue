<template>
  <div>
    <CodeLight path="list/edit/remove/Demo1">
      <template #tip>
        <!--删除行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listEditRemove')">
          <div>通过调用 <ApiLink name="list" prop="remove" /> 方法临时删除行，示例中点击行的删除按钮会移除该行，点击获取删除按钮查看已删除的行数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
