<script lang="ts" setup>
defineProps({
  name: {
    type: String,
  }
})
</script>
<template>
  <div class="profile">
    <div class="image">
            <img>
            <h4>{{ name }}</h4>
        </div>
        <div class="likes">
            <img>
            <h5></h5>
        </div>
        <div class="follower">
            <img>
            <h5></h5>
        </div>
        <div class="bio">
            <p></p>
        </div>
  </div>
</template>

<style>
    .profile {
        padding-top: 75px;
    }
    .image > img {
        background-color: black;
        width: 100px;
        height: 100px;
    }
</style>