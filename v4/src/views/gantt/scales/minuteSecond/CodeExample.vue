<template>
  <div>
    <CodeLight path="gantt/scales/minuteSecond/Demo1">
      <template #tip>
        <!--秒视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesMinuteSecond')">
          <div>默认解析到秒 yyyy-MM-dd HH:mm:ss，以秒为维度进行渲染</div>
        </vxe-tip>
        <!--秒视图注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttScalesMinuteSecondD12')">
          <div>当使用秒视图时，应该控制好天数的限制，比如一分钟内，当渲染分钟数过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/minuteSecond/Demo2">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesMinuteSecondD21')">
          <div>指定格式，精确到毫秒，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
