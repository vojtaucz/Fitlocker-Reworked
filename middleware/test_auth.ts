export default addRouteMiddleware('/', (to, from) => {
    let logged = false;
    if (logged) {
        return navigateTo(to)
    }
    else {
        return navigateTo('/login',)
    }
}, { global: true })