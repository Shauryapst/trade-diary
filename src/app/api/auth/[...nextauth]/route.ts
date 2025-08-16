import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import FacebookProvider from 'next-auth/providers/facebook'
import CredentialsProvider from 'next-auth/providers/credentials'
// import { PrismaAdapter } from '@auth/prisma-adapter'
// import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export const { handlers, auth, signIn, signOut } = NextAuth({
  // adapter: PrismaAdapter(prisma), // Temporarily disabled until database is set up
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Temporarily disable database lookup until Prisma is set up
        // const user = await prisma.user.findUnique({
        //   where: {
        //     email: credentials.email
        //   }
        // })

        // // Check if user exists and has a password (credentials user)
        // if (!user || !user.password) {
        //   return null
        // }

        // const isPasswordValid = await bcrypt.compare(
        //   credentials.password as string,
        //   user.password
        // )

        // if (!isPasswordValid) {
        //   return null
        // }

        // return {
        //   id: user.id,
        //   email: user.email,
        //   name: user.name,
        // }

        // Temporary: Allow any email/password for testing
        return {
          id: '1',
          email: credentials.email as string,
          name: 'Test User',
        }
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  pages: {
    signIn: '/auth/signin',
  },
  callbacks: {
    async jwt({ token, user, account }: any) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }: any) {
      if (token) {
        session.user.id = token.id as string
      }
      return session
    },
    async signIn({ user, account, profile }: any) {
      if (account?.provider === 'google' || account?.provider === 'facebook') {
        try {
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email! }
          })

          if (!existingUser) {
            await prisma.user.create({
              data: {
                email: user.email!,
                name: user.name,
              }
            })
          }
          return true
        } catch (error) {
          console.error('Error creating/updating user:', error)
          return false
        }
      }
    
      return true
    }
  }
})

export const { GET, POST } = handlers
