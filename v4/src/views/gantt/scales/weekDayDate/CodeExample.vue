<template>
  <div>
    <CodeLight path="gantt/scales/weekDayDate/Demo1">
      <template #tip>
        <!--自定义周的开始日-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesWeekDayDate')">
          <div>自定义周的开始日，默认周一开始，通过设置 <ApiLink name="gantt" prop="startDay" /> 来自定义一周的开始日</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/weekDayDate/Demo2">
      <template #tip>
        <!--周二开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesWeekDayDateD21')">
          <div>通过 <ApiLink name="gantt" prop="startDay" /> 设置周的开始日为周二</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/weekDayDate/Demo3">
      <template #tip>
        <!--周三开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesWeekDayDateD31')">
          <div>通过 <ApiLink name="gantt" prop="startDay" /> 设置周的开始日为周三</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/weekDayDate/Demo4">
      <template #tip>
        <!--周四开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesWeekDayDateD41')">
          <div>通过 <ApiLink name="gantt" prop="startDay" /> 设置周的开始日为周四</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/weekDayDate/Demo5">
      <template #tip>
        <!--周五开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesWeekDayDateD51')">
          <div>通过 <ApiLink name="gantt" prop="startDay" /> 设置周的开始日为周五</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/weekDayDate/Demo6">
      <template #tip>
        <!--周六开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesWeekDayDateD61')">
          <div>通过 <ApiLink name="gantt" prop="startDay" /> 设置周的开始日为周六</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/weekDayDate/Demo7">
      <template #tip>
        <!--周日开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesWeekDayDateD71')">
          <div>通过 <ApiLink name="gantt" prop="startDay" /> 设置周的开始日为周日</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
