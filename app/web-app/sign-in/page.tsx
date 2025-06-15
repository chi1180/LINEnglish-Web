import AccountManageBtn from "@/components/account-manage-btn";

export default function SignInPage() {
  return (
    <div className="h-screen grid place-content-center">
      <div className="py-48 px-28 rounded-lg border-2 border-(--primary) flex gap-16 flex-col items-center shadow-lg">
        <h2 className="text-6xl text-(--text)">Sign in with LINE</h2>
        <AccountManageBtn btn_type="login" />
      </div>
    </div>
  );
}
