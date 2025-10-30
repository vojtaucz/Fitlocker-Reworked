<script setup lang="ts">
import user_exist_check from '~/middleware/user_exist_check';

  definePageMeta({
    middleware: [user_exist_check]
     })
</script>
<template>
  <div>
    <mainpage-header/>
    <profile-profileimg :name="$route.params.user" />
    <profile-posts/>
  </div>
</template>


