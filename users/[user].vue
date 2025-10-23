<script setup lang="ts">
definePageMeta({
  middleware: ['user_exist_check.ts']
})
</script>
<template>
  <div>
    <mainpage-header/>
    <profile-profileimg :name="$route.params.user" />
    <profile-posts/>
  </div>
</template>

