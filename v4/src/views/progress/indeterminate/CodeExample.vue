<template>
  <div>
    <CodeLight path="progress/indeterminate/Demo1">
      <template #tip>
        <!--不确定进度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressIndeterminate')">
          <div>通过 <ApiLink name="progress" prop="indeterminate" /> 设置为不确定进度状态，进度条会来回移动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
