<template>
  <div>
    <CodeLight path="gantt/tree/line/showLine/Demo1">
      <template #tip>
        <!--连接线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeLineShowLine')">
          <div>通过配置 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="table" prop="showLine" /> 属性来开启树节点连接线，<ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="showRootLine" /> 用于控制是否显示根节点连接线<br></div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/line/showLine/Demo2">
      <template #tip>
        <!--单选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeLineShowLineD21')">
          <div>开启树节点连接线，同时配置单选框列进行选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/line/showLine/Demo3">
      <template #tip>
        <!--复选框与连接线-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeLineShowLineD31')">
          <div>开启树节点连接线，同时配置复选框列进行选择</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/line/showLine/Demo4">
      <template #tip>
        <!--筛选与排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeLineShowLineD41')">
          <div>开启树节点连接线，同时使用列筛选和排序功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
