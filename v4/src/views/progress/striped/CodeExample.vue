<template>
  <div>
    <CodeLight path="progress/striped/Demo1">
      <template #tip>
        <!--条纹动画-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressStriped')">
          <div>通过 <ApiLink name="progress" prop="striped" /> 和 <ApiLink name="progress" prop="animated" /> 显示动态条纹效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
