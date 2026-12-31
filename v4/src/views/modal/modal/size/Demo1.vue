<template>
  <div>
    <vxe-button content="特大尺寸" size="xlarge" @click="val1 = true"></vxe-button>
    <vxe-modal v-model="val1" :width="600" :height="400" size="xlarge" show-footer show-confirm-button>
      <template #default>
        <div>特大尺寸</div>
      </template>
    </vxe-modal>

    <vxe-button content="大型尺寸" size="large" @click="val2 = true"></vxe-button>
    <vxe-modal v-model="val2" :width="600" :height="400" size="large" show-footer show-confirm-button>
      <template #default>
        <div>大型尺寸</div>
      </template>
    </vxe-modal>

    <vxe-button content="默认尺寸" @click="val3 = true"></vxe-button>
    <vxe-modal v-model="val3" :width="600" :height="400" show-footer show-confirm-button>
      <template #default>
        <div>默认尺寸</div>
      </template>
    </vxe-modal>

    <vxe-button content="中等尺寸" size="medium" @click="val4 = true"></vxe-button>
    <vxe-modal v-model="val4" :width="600" :height="400" size="medium" show-footer show-confirm-button>
      <template #default>
        <div>中等尺寸</div>
      </template>
    </vxe-modal>

    <vxe-button content="小型尺寸" size="small" @click="val5 = true"></vxe-button>
    <vxe-modal v-model="val5" :width="600" :height="400" size="small" show-footer show-confirm-button>
      <template #default>
        <div>小型尺寸</div>
      </template>
    </vxe-modal>

    <vxe-button content="超小尺寸" size="mini" @click="val6 = true"></vxe-button>
    <vxe-modal v-model="val6" :width="600" :height="400" size="mini" show-footer show-confirm-button>
      <template #default>
        <div>超小尺寸</div>
      </template>
    </vxe-modal>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(false)
const val2 = ref(false)
const val3 = ref(false)
const val4 = ref(false)
const val5 = ref(false)
const val6 = ref(false)
</script>
