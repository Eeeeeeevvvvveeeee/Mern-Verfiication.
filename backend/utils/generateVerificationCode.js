import jwt from 'jsonwebtoken'                              

export const generateVerificationToken = () => Math.floor(100000 + Math.random() * 900000).toString() // This function generates a random 6-digit verification code by generating a random number between 100000 and 999999, and then converting it to a string.
export const verificationTokenExpiresAt = () => Date.now() + 24 * 60 * 60 * 1000 //24 hour

export const generateTokenAndSetCookie = (res,userId) =>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET,{
        expiresIn:"7d",
    })
    res.cookie("token",token,{
        httpOnly: true,//prevents client-side JavaScript from accessing the cookie, enhancing security against XSS attacks
        secure: process.env.NODE_ENV === "production",
        sameSite: "Strict",//prevents the browser from sending the cookie along with cross-site requests, mitigating CSRF attacks
        maxAge: 7*24*60*60*1000,//7 days in milliseconds
    })
    return token
}