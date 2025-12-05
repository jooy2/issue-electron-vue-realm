<script setup>
import { ipcRenderer } from 'electron'
import Logger from '../../js/Logger'
import { ref } from 'vue'
import RealmDatabase from '../../js/RealmDatabase'

Logger.initialize()

let stopInterval = null
let count = ref(0)
let queryData = ref(null)
let isTesting = ref(false)

const handleStartTest = async () => {
  const realm = await RealmDatabase.open()

  queryData.value = realm.getAnyData()
  isTesting.value = true

  stopInterval = setInterval(() => {
    const result = realm.doCreateDummyData()

    if (result) {
      realm.doDeleteDummyData(result.id)
    }

    // Logger.log(`Query ${count.value} called`)
    count.value++
  }, 10)
}

const handleStopTest = () => {
  if (stopInterval) {
    clearInterval(stopInterval)
    stopInterval = null
  }

  isTesting.value = false
}

const handleOpenNewWindow = () => {
  ipcRenderer.send('onOpenNewWindow')
}
</script>

<template>
  <v-container>
    <v-row align="center" class="text-center">
      <v-col cols="6">
        <v-btn block color="primary" @click="handleOpenNewWindow"> Open new window </v-btn>
      </v-col>
      <v-col cols="12" v-if="isTesting"> Query count: {{ count }} </v-col>
      <v-col cols="6">
        <v-btn
          block
          :color="isTesting ? 'error' : 'primary'"
          @click="isTesting ? handleStopTest() : handleStartTest()"
        >
          {{ isTesting ? 'Stop' : 'Start' }} test
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>
