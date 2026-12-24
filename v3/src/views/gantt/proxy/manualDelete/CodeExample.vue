<template>
  <div>
    <CodeLight path="gantt/proxy/manualDelete/Demo1">
      <template #tip>
        <!--手动调用 - 删除已选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxyManualDelete')">
          <div>当需要对细节逻辑灵活的进行详细控制时，比如手动调用删除已选行列表，通过调用提交代理 <ApiLink name="gantt" prop="commitProxy" />(code) 方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
