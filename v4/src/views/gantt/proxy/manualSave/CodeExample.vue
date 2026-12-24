<template>
  <div>
    <CodeLight path="gantt/proxy/manualSave/Demo1">
      <template #tip>
        <!--手动调用 - 增删改查-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxyManualSave')">
          <div>当需要对细节逻辑灵活的进行详细控制时，通过调用 <ApiLink name="gantt" prop="commitProxy" />(code) 方法以及相关实例方法完成新增、删除、标记、保存等操作</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
