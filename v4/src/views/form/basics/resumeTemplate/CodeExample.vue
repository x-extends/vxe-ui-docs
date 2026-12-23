<template>
  <div>
    <CodeLight path="form/basics/resumeTemplate/Demo1">
      <template #tip>
        <!--实现简历模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsResumeTemplate')">
          <div>通过设置 <ApiLink name="form" prop="border" /> 和分组布局来实现简历模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
