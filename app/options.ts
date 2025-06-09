import type { Session, AuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import LineProvider from "next-auth/providers/line";

interface ExtendedJWT extends JWT {
  lineAccessToken?: string;
  lineRefreshToken?: string;
  lineIdToken?: string;
  lineTokenExpires?: number;
  lineUserId?: string;
}

interface ExtendedSession extends Session {
  lineAccessToken?: string;
  user: {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    lineUserId?: string;
  };
}

interface LineResponseType {
  access_token: string;
  expires_in: number;
  id_token: string;
  refresh_token: string;
  scope: string;
  token_type: string;
}

export const authOptions: AuthOptions = {
  providers: [
    LineProvider({
      clientId: process.env.LINE_CLIENT_ID || "",
      clientSecret: process.env.LINE_CLIENT_SECRET || "",
      authorization: { params: { scope: "profile openid email" } },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,

  callbacks: {
    async jwt({ token, account, user }) {
      const extendedToken = token as ExtendedJWT;

      // First time to sign in
      if (account && user) {
        console.log("Fitst time authentic info:", { account, user });

        return {
          ...extendedToken,
          // Special information of LINE
          lineAccessToken: account.access_token,
          lineRefreshToken: account.refresh_token,
          lineIdToken: account.id_token,
          lineTokenExpires: account.expires_at ? account.expires_at * 1000 : 0, // ミリ秒単位に変換
          lineUserId: account.providerAccountId, // LINEのユーザーID
        };
      }

      // Check token's due date
      if (
        extendedToken.lineTokenExpires &&
        Date.now() < extendedToken.lineTokenExpires
      ) {
        return extendedToken;
      }

      // Refresh the token if token's due date were out
      if (extendedToken.lineRefreshToken) {
        try {
          const response = await fetch(
            "https://api.line.me/oauth2/v2.1/token",
            {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: new URLSearchParams({
                grant_type: "refresh_token",
                refresh_token: extendedToken.lineRefreshToken,
                client_id: process.env.LINE_CLIENT_ID || "",
                client_secret: process.env.LINE_CLIENT_SECRET || "",
              }),
            },
          );

          const tokens: LineResponseType = await response.json();

          if (!response.ok) throw tokens;

          return {
            ...extendedToken,
            lineAccessToken: tokens.access_token,
            lineRefreshToken:
              tokens.refresh_token ?? extendedToken.lineRefreshToken,
            lineIdToken: tokens.id_token,
            lineTokenExpires: Date.now() + tokens.expires_in * 1000,
          };
        } catch (error) {
          console.error("Token refresh error:", error);
          // May user have to login again
          return extendedToken;
        }
      }

      return extendedToken;
    },

    async session({ session, token }) {
      const extendedToken = token as ExtendedJWT;
      const extendedSession = session as ExtendedSession;

      // Copy need information from JWT to session
      extendedSession.lineAccessToken = extendedToken.lineAccessToken;

      // Extend user details
      if (extendedSession.user) {
        extendedSession.user.lineUserId = extendedToken.lineUserId;
      }

      return extendedSession;
    },

    async redirect({ url, baseUrl }) {
      if (url.startsWith(baseUrl)) {
        // If inside of app
        return url;
      }

      if (url.startsWith("/")) {
        // If relative path
        return `${baseUrl}${url}`;
      }

      return baseUrl.concat("/web-app");
    },
  },

  // Settion setting
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  debug: process.env.NODE_ENV === "development",

  // Custom pages setting
  pages: {
    signIn: "/web-app/sign-in",
    error: "/web-app/auth/error",
  },
};
