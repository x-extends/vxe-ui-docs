<template>
  <div>
    <CodeLight path="pulldown/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownSize')">
          <div>通过 <ApiLink name="pulldown" prop="size" /> 设置尺寸大小，支持 xlarge、large、medium、small、mini，未设置时使用默认尺寸，尺寸影响下拉选项的字号与行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
