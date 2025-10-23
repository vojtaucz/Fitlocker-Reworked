<template>
  <div>
    <form>
            <h2>Přihlášení</h2>
            <input name="email" type="email" placeholder="Váš@email.cz">
            <input name="name" placeholder="Váše jméno">
            <input name="heslo" type="password" placeholder="*******">
            <button type="submit">
                Přihlásit
            </button>
        </form>
  </div>
</template>

<script lang="ts" setup>
</script>

<style>
    form {
        padding-top:  50px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 25px;
       } 
       form > input {
        width: 9vw ;
       }
       h2 {
        font-family: inter;
       }
       p , button{
        font-family: inter;
       }
</style>