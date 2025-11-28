import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                // Demo user
                if (credentials?.email === "admin@edupro.pl" && credentials?.password === "admin") {
                    return { id: "1", name: "Admin", email: "admin@edupro.pl" };
                }
                return null;
            }
        })
    ],
    pages: {
        signIn: '/login',
    },
    secret: 'super-secret-demo-key-123', // In production use env var
});

export { handler as GET, handler as POST };
