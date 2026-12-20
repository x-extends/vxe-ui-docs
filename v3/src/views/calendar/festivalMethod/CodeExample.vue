<template>
  <div>
    <CodeLight path="calendar/festivalMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示节假日">
          <div>通过 <ApiLink name="calendar" prop="festival-method" /> 设置显示节假日</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="calendar/festivalMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示小圆点">
          <div>通过 <ApiLink name="calendar" prop="festival-method" /> 设置显示小圆点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
