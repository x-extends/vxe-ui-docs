<template>
  <div>
    <CodeLight path="gantt/template/layout/Demo1">
      <template #tip>
        <!--自定义布局模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateLayout')">
          <div>通过自定义插槽模板自由组合甘特图各区域的内容，支持 form、toolbar、top、bottom、left、right、asideLeft、asideRight、pager 等插槽</div>
        </vxe-tip>
        <!--自定义布局模板-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttTemplateLayoutD12')">
          <div><ApiLink name="gantt" prop="form" />：自定义表单模板</div>
          <div><ApiLink name="gantt" prop="toolbar" />：自定义工具栏模板</div>
          <div><ApiLink name="gantt" prop="top" />：自定义顶部模板</div>
          <div><ApiLink name="gantt" prop="bottom" />：自定义底部模板</div>
          <div><ApiLink name="gantt" prop="left" />：自定义左边模板</div>
          <div><ApiLink name="gantt" prop="right" />：自定义右边模板</div>
          <div><ApiLink name="gantt" prop="asideLeft" />：自定义左侧模板</div>
          <div><ApiLink name="gantt" prop="asideRight" />：自定义右侧模板</div>
          <div><ApiLink name="gantt" prop="pager" />：自定义分页模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/template/layout/Demo2">
      <template #tip>
        <!--自定义布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTemplateLayoutD21')">
          <div>自定义布局，非常灵活任意组合布局，想怎么拼接就怎么拼接</div>
        </vxe-tip>
        <!--自定义布局模板注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttTemplateLayoutD22')">
          <div>自定义布局由 3 部分组成的二维数组，[[头部], [主体+支持侧边栏], [尾部]]</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/template/layout/Demo3">
      <template #tip>
        <!--左右两侧-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTemplateLayoutD31')">
          <div>通过 <ApiLink name="gantt" prop="layouts" /> 自定义布局，将区域分为左右两侧和中间内容区</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/template/layout/Demo4">
      <template #tip>
        <!--去掉左右两侧-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTemplateLayoutD41')">
          <div>通过 <ApiLink name="gantt" prop="layouts" /> 自定义布局，去掉左右两侧区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
