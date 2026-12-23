<template>
  <div>
    <CodeLight path="list/edit/full/Demo1">
      <template #tip>
        <!--增删操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listEditFull')">
          <div>实现增加、删除行操作，示例中通过 <ApiLink name="list" prop="insert" />、<ApiLink name="list" prop="insertAt" />、<ApiLink name="list" prop="insertNextAt" /> 方法新增行，通过 <ApiLink name="list" prop="remove" /> 方法删除行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
