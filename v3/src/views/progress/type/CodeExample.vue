<template>
  <div>
    <CodeLight path="progress/type/Demo1">
      <template #tip>
        <!--进度条类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressType')">
          <div>通过 <ApiLink name="progress" prop="type" /> 设置进度条类型，可选 line、circle、dashboard</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/type/Demo2">
      <template #tip>
        <!--环形进度条-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressTypeD21')">
          <div>设置 <ApiLink name="progress" prop="type" /> 为 circle，显示为环形进度条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/type/Demo3">
      <template #tip>
        <!--仪表盘进度条-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressTypeD31')">
          <div>设置 <ApiLink name="progress" prop="type" /> 为 dashboard，显示为仪表盘进度条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
