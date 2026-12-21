<template>
  <div>
    <CodeLight path="gantt/base/overflow/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="溢出隐藏">
          <div>当内容溢出时显示为省略号，<ApiLink name="gantt" prop="show-overflow" /> 和 <ApiLink name="gantt" prop="show-header-overflow" /> 和 <ApiLink name="gantt" prop="show-footer-overflow" /></div>
          <div><ApiLink name="gantt" prop="ellipsis" /> 当内容溢出时显示为省略号</div>
          <div><ApiLink name="gantt" prop="title" /> 当内容溢出时显示为省略号并用原生 title 显示</div>
          <div><ApiLink name="gantt" prop="tooltip" /> 当内容溢出时显示为省略号并用 tooltip 显示</div>
        </vxe-tip>
        <vxe-tip status="success" title="小提示">
          <div>当设置 <ApiLink name="gantt" prop="show-overflow" />=true 默认值由 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="mode" /> 设置</div>
          <div>当设置 <ApiLink name="gantt" prop="show-header-overflow" />=true 默认值由 <ApiLink name="gantt" prop="header-tooltip-config" />.<ApiLink name="gantt" prop="mode" /> 设置</div>
          <div>当设置 <ApiLink name="gantt" prop="show-footer-overflow" />=true 默认值由 <ApiLink name="gantt" prop="footer-tooltip-config" />.<ApiLink name="gantt" prop="mode" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/overflow/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="鼠标进入提示面板">
          <div>通过设置 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="enterable" /> 开启鼠标是否可进入到面板中，设置 <ApiLink name="gantt" prop="tooltip-config" />.<ApiLink name="gantt" prop="defaultPlacement" /> 可以设置默认方向</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
