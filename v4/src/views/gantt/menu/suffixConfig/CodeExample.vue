<template>
  <div>
    <CodeLight path="gantt/menu/suffixConfig/Demo1">
      <template #tip>
        <!--自定义后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttMenuSuffixConfig')">
          <div>通过 <ApiLink name="gantt" prop="suffix-config" /> 参数来配置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/menu/suffixConfig/Demo2">
      <template #tip>
        <!--自定义后缀-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttMenuSuffixConfigD21')">
          <div>通过 <ApiLink name="gantt" prop="suffix-config" />.<ApiLink name="gantt" prop="icon" /> 使用 SVG 渲染自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
