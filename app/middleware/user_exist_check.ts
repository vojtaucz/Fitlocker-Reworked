export default defineNuxtRouteMiddleware((to, from) => {
    let users = ["max","jon","admin"]
    if (!users.includes(to.params.user)) {
        return navigateTo('/users/_404')
    }
})