<script setup lang="ts">
  definePageMeta({
     middleware: 'user-exist-check'
     })
</script>
<template>
  <div>
    <mainpage-header/>
    <profile-profileimg :name="$route.params.user" />
    <profile-posts/>
  </div>
</template>


