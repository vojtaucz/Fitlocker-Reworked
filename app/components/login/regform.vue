<script lang="ts" setup>
const router = useRouter()
  const nameform = ref('')
  const emailform = ref('')
  const passform = ref('')
  const errtext = ref('')
  function sendreg() {
    try {
      $fetch("/api/adduser", {
      method: "POST",
      body: {
          name: nameform.value,
          email: emailform.value,
          password: passform.value
        }
    })
    nameform.value = "";
    emailform.value = "";
    passform.value = "";
    } catch(error) {
      errtext.value = "zmrde malo znaku " + error 
    }
    
  }
</script>
<template>
  <div class="form">
            <h2>Registrace</h2>
            <input v-model="nameform" placeholder="Váše jméno">
            <input v-model="emailform" type="email" placeholder="Váš@email.zde">
            <input v-model="passform" type="password" placeholder="Heslo">
            <button type="submit" @click="sendreg()">
                Registrovat
            </button>
            <a @click="router.push('/login')" >Máte účet?</a>
            <p style="color: red;" v-text="errtext" ></p>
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