import { betterAuth } from "better-auth";
import {drizzleAdapter} from 'better-auth/adapters/drizzle'
import { db } from "./db";
import { admin } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";

const adminRole = 'admin'
const userRole = 'user'

export const auth = betterAuth({
    
    database: drizzleAdapter(db,{
        provider: 'pg'
    }),
    socialProviders: {
        google : {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
            mapProfileToUser: (profile) => {
                return{
                    name: profile.name,
                email: profile.email,
                image: profile.picture,
                role:userRole // any user logged in will be normal user ny default
                }
            }
        }
    },
    plugins: [
        admin({
            adminRoles : [adminRole],
            defaultRole: userRole
        }),
        nextCookies(),
    ]
    
})

// here we are implementing auth login using goole authentication using betterauth
// data base connection

// appName: 'Next.js blog',
// secret : process.env.BETTER_AUTH_SECRET || 'BETTER_AUTH_SECRET',
//     baseURL : process.env.BASE_URL,
//     emailAndPassword : {
//         enabled : true,
//         requireEmailVerification : false,
//         minPasswordLength: 6,
//         maxPasswordLength :128,
//         autoSignIn : false
//     },
//     session : {
//         expiresIn : 60*60*24*7,
//         updateAge : 60*60*24,
//         cookieCache : {
//             enabled : true,
//             maxAge : 5*60*60
//         },
//         disableSessionRefresh : true,
//     },
//     advanced : {
//         useSecureCookies : process.env.NODE_ENV === 'production',
//         defaultCookieAttributes : {
//             httpOnly: true,
//             secure: process.env.NODE_ENV === 'production'
//         }
//     }