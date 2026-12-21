<template>
  <div>
    <CodeLight path="collapse/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.collapseBase')">
          <div>演示 <ApiLink name="collapse" /> 的基础用法</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="collapse/base/Demo2">
      <template #tip>
        <!--不显示图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.collapseBaseD21')">
          <div>通过 <ApiLink name="collapse" prop="expand-config" />.<ApiLink name="collapse" prop="showIcon" /> 控制是否显示图标，示例中设置为 false 不显示图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
