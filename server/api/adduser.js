import bcrypt from 'bcrypt';
import { connectiondtb } from '../dtb/connection';
export default defineEventHandler(async(event) => {
    const requestbody = await readBody(event);
    const connection = await connectiondtb()
    const err = checkpassword(requestbody.password)
        const hashedPassword = await bcrypt.hash(requestbody.password, 10);
        try {
            const resolut = await connection.execute('INSERT INTO users (name,email,password) VALUES (?,?,?)',[requestbody.name, requestbody.email, hashedPassword])
            await connection.end();
        } catch(dberror) {
        await connection.end();
        return resolut
    }
})
function checkpassword(password) {
    if (password.lenght < 5) {
        return 303
    }
}