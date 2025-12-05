<template>
  <v-app>
    <router-view />
  </v-app>
</template>

<style>
html {
  overflow-y: auto !important;
}
html,
body {
  width: 100%;
  height: 100%;
}
/* Do not force capitalization of button text */
.v-btn {
  text-transform: unset !important;
}
</style>
