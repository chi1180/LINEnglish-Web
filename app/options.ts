import handler from "next-auth";
import type { Session, AuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import LineProvider from "next-auth/providers/line";
import { get } from "http";

// 拡張されたJWT型を定義（LINE特有の情報を含む）
interface ExtendedJWT extends JWT {
  lineAccessToken?: string;
  lineRefreshToken?: string;
  lineIdToken?: string;
  lineTokenExpires?: number;
}

// 拡張されたセッション型を定義
interface ExtendedSession extends Session {
  lineAccessToken?: string;
  user: {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    // LINE特有の情報を追加
    lineUserId?: string;
  };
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

  // コールバック関数を定義して認証情報を処理
  callbacks: {
    // JWT生成・更新時のコールバック
    async jwt({ token, account, user }) {
      const extendedToken = token as ExtendedJWT;

      // 初回サインイン時（accountとuserが存在する場合）
      if (account && user) {
        console.log("初回認証情報:", { account, user });

        return {
          ...extendedToken,
          // LINE特有の情報をJWTに保存
          lineAccessToken: account.access_token,
          lineRefreshToken: account.refresh_token,
          lineIdToken: account.id_token,
          lineTokenExpires: account.expires_at ? account.expires_at * 1000 : 0, // ミリ秒単位に変換
          lineUserId: account.providerAccountId, // LINEのユーザーID
        };
      }

      // トークンの有効期限チェック（リフレッシュ処理が必要な場合）
      if (
        extendedToken.lineTokenExpires &&
        Date.now() < extendedToken.lineTokenExpires
      ) {
        return extendedToken;
      }

      // トークンの有効期限切れの場合、リフレッシュトークンを使用して更新
      // （LINE認証ではリフレッシュトークンの使用方法が特殊な場合があります）
      if (extendedToken.lineRefreshToken) {
        try {
          // リフレッシュトークンを使用してアクセストークンを更新するロジック
          // 注: 実際の実装にはLINE APIを呼び出す必要があります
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

          const tokens = await response.json();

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
          console.error("トークンリフレッシュエラー:", error);
          // エラー時は既存のトークンを返す（ユーザーは再ログインが必要かもしれません）
          return extendedToken;
        }
      }

      return extendedToken;
    },

    // セッション生成・更新時のコールバック
    async session({ session, token }) {
      const extendedToken = token as ExtendedJWT;
      const extendedSession = session as ExtendedSession;

      // JWTからセッションに必要な情報をコピー
      extendedSession.lineAccessToken = extendedToken.lineAccessToken;

      // ユーザー情報を拡張
      if (extendedSession.user) {
        extendedSession.user.lineUserId = extendedToken.lineUserId;
      }

      return extendedSession;
    },

    // リダイレクト処理のカスタマイズ
    async redirect({ url, baseUrl }) {
      // 認証成功後のリダイレクト先をカスタマイズ
      if (url.startsWith(baseUrl)) {
        // アプリ内部のURLの場合はそのままリダイレクト
        return url;
      }

      if (url.startsWith("/")) {
        // 相対パスの場合はbaseUrlと結合
        return `${baseUrl}${url}`;
      }
      // デフォルトはベースURLにリダイレクト
      return baseUrl.concat("/web-app");
    },
  },

  // セッション設定
  session: {
    strategy: "jwt", // JWTベースのセッション管理
    maxAge: 30 * 24 * 60 * 60, // 30日間（秒単位）
  },

  // デバッグモード（開発時のみ有効にします）
  debug: process.env.NODE_ENV === "development",

  // カスタムページの設定（必要に応じて）
  pages: {
    signIn: "/web-app",
    error: "/web-app/auth/error",
  },
};
