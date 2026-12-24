<template>
  <div>
    <CodeLight path="gantt/base/round/Demo1">
      <template #tip>
        <!--圆角-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseRound')">
          <div>圆角边框，通过设置 <ApiLink name="gantt" prop="round" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/round/Demo2">
      <template #tip>
        <!--出现滚动条时-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseRoundD21')">
          <div>开启圆角边框并出现滚动条时的效果，原生滚动条样式受浏览器支持限制，可通过样式自行修改</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttBaseRoundD22')">
          <div>原生滚动条的样式受限于浏览器支持情况，可以自行通过样式去修改</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
