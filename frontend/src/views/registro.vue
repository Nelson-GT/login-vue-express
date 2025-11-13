<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref("")
const password = ref("")
const confirmarPassword = ref("")
const router = useRouter()

const handleSubmit = async () => {

  if (!email.value.includes('@')) {
    alert("Formato de correo inválido.")
    return
  }

  const partesArroba = email.value.split('@')
  const parteLocal = partesArroba[0]
  const restoDominio = partesArroba[1]

  if (parteLocal.length < 4) {
    alert("Formato de correo inválido.")
    return
  }

  if (!restoDominio.includes('.')) {
    alert("Formato de correo inválido.")
    return
  }

  const partesPunto = restoDominio.split('.')
  const nombreDominio = partesPunto[0]
  const extension = partesPunto[1]

  if (nombreDominio.length <= 3) {
    alert("Formato de correo inválido.")
    return
  }

  if (extension.length < 2) {
    alert("Formato de correo inválido.")
    return
  }

  if (password.value !== confirmarPassword.value) {
    alert("Las contraseñas no coinciden.")
    return
  }

  try {
    const response = await fetch('http://localhost:3000/registro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })

    const data = await response.json()

    if (response.ok) {
      alert("Registro exitoso, redirigiendo al login.")
      router.push('/')
    } else {
      alert('Error al iniciar sesión')
    }

  } catch (error) {
    console.error(error)
    alert("Error interno, por favor, intentelo más tarde.")
  }
}

</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen py-2">
    <div class="flex flex-col rounded-lg p-8 border max-w-lg w-full shadow-lg">
      <div class="flex flex-row w-full text-center justify-center gap-6">
        <h1 class="font-bold text-4xl">Registrate</h1>
      </div>
      <div class="flex flex-col gap-6 mt-8">
        <form @submit.prevent="handleSubmit">

          <div class="my-4">
            <label class="block mb-2 font-bold text-gray-700" for="email"
              >Correo Electrónico*</label
            >
            <input
              v-model="email"
              type="email"
              id="email"
              placeholder="correo@ejemplo.com"
              class="w-full border rounded-lg border-gray-300 bg-gray-50 px-6 py-4 font-bold hover:bg-gray-200"
            />
          </div>

          <div class="my-4">
            <label class="block mb-2 font-bold text-gray-700" for="email"
              >Contraseña*</label
            >
            <input
              v-model="password"
              type="password"
              id="password"
              placeholder="abc123"
              class="w-full border rounded-lg border-gray-300 bg-gray-50 px-6 py-4 font-bold hover:bg-gray-200"
            />
          </div>

          <div class="my-4">
            <label class="block mb-2 font-bold text-gray-700" for="email"
              >Confirmar Contraseña*</label
            >
            <input
              v-model="confirmarPassword"
              type="password"
              id="confirmarPassword"
              placeholder="abc123"
              class="w-full border rounded-lg border-gray-300 bg-gray-50 px-6 py-4 font-bold hover:bg-gray-200"
            />
          </div>

          <div class="mt-10">
            <button
              class="w-full border rounded-lg border-green-400 bg-green-200 px-6 py-4 font-bold hover:bg-green-300"
              type="submit"
            >
              Registrarse
            </button>
          </div>
        </form>
        <div class="flex flex-row items-center justify-center mt-2">
          <p>¿ Ya tienes cuenta ? <a href="/" class="font-medium text-purple-900">Inicia sesión aquí</a></p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
