<script lang="ts" setup>
const router = useRouter()
const email = ref('')
const password = ref('')
async function submit () {
  try {
    const pass = await $fetch("/api/login", {
    method: "POST",
    body: {
      email: email.value,
      password: password.value
    }
  }) 
  email.value = ""
  password.value = ""
  console.log(pass);
  localStorage.setItem('auth_token', pass.token)
  router.push('/')
  } catch(error
  ) {

  }
  
    
}
</script>
<template>
  <div class="form">
            <h2>Přihlášení</h2>
            <input v-model="email" type="email" placeholder="Váš@email.cz">
            <input v-model="password" type="password" placeholder="*******">
            <button type="submit" @click="submit()">
                Přihlásit
            </button>
            <a @click="router.push('/register')" >Potřebujete si účet vytvořit?</a>
            <a @click="router.push('/forgotten-password')" >Zapomenute heslo?</a>
  </div>
</template>


<style>
    .form {
        padding-top:  50px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 25px;
       } 
       .form > input {
        width: 9vw ;
       }
       h2 {
        font-family: inter;
       }
       p , button{
        font-family: inter;
       }
       a {
        color:blue;
        text-decoration: underline;
       }
</style>