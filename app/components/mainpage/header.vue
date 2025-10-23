<template>
  <div class="header">
    <a class="Hpg" @click="router.push('/')"><img></a>
    <input name="search" @submit="router.push('/posts/q?s={{ search.value }}')">
    <a class="Pfs" @click="handleProfileClick()"><img src=""></a>
  </div>
</template>
<script setup lang="ts">
const router = useRouter()
const user = useState('user')

const handleProfileClick = () => {
  if (user.value) {
    router.push('/profile')
  } else {
    router.push('/login')
  }
}

</script>
<style>
</style>