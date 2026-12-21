<template>
  <div>
    <CodeLight path="date-picker/week/startDay/Demo1">
      <template #tip>
        <!--自定义周的开始日-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerWeekStartDay')">
          <div>默认周一开始，通过设置 <ApiLink name="date-picker" prop="start-day" /> 来自定义一周的开始日</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/week/startDay/Demo2">
      <template #tip>
        <!--周二开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerWeekStartDayD21')">
          <div>通过 <ApiLink name="date-picker" prop="start-day" /> 设置起始星期</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/week/startDay/Demo3">
      <template #tip>
        <!--周三开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerWeekStartDayD31')">
          <div>通过 <ApiLink name="date-picker" prop="start-day" /> 设置起始星期</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/week/startDay/Demo4">
      <template #tip>
        <!--周四开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerWeekStartDayD41')">
          <div>通过 <ApiLink name="date-picker" prop="start-day" /> 设置起始星期</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/week/startDay/Demo5">
      <template #tip>
        <!--周五开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerWeekStartDayD51')">
          <div>通过 <ApiLink name="date-picker" prop="start-day" /> 设置起始星期</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/week/startDay/Demo6">
      <template #tip>
        <!--周六开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerWeekStartDayD61')">
          <div>通过 <ApiLink name="date-picker" prop="start-day" /> 设置起始星期</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/week/startDay/Demo7">
      <template #tip>
        <!--周日开始-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerWeekStartDayD71')">
          <div>通过 <ApiLink name="date-picker" prop="start-day" /> 设置起始星期</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
