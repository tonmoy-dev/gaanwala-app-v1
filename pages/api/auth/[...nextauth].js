import { compare } from 'bcryptjs';
import NextAuth from "next-auth/next";
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import connectdb from '../../../src/configs/database/conn';
import Users from "../../../src/models/Schema";


export default NextAuth({
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET
		}),
		CredentialsProvider({
			name: "Credentials",
			async authorize(credentials, req) {
				connectdb().catch(error => { error: "Connection Failed...!" })
				const result = await Users.findOne({ email: credentials.email })
				if (!result) {
					throw new Error("No user Found with Email Please Sign Up...!")
				}
				const checkPassword = await compare(credentials.password, result.password);
				if (!checkPassword || result.email !== credentials.email) {
					throw new Error("Username or Password doesn't match");
				}
				return result;
			}
		})
	],
	secret: process.env.JWT_SECRET,
});
