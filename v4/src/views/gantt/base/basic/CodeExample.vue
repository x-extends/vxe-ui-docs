<template>
  <div>
    <CodeLight path="gantt/base/basic/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseBasic')">
          <div>适合用于低代码平台，纯 JSON 生成表单</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/basic/Demo2">
      <template #tip>
        <!--动态列控制-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseBasicD21')">
          <div>通过动态修改 <ApiLink name="gantt" prop="columns" /> 控制列的显示与隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
