import { pageMeta } from "@/lib/site";
import { ACC } from "@/lib/accountText";
import Login from "@/components/Login";
import { mailConfigured } from "@/lib/account/mail";
export const metadata = { ...pageMeta("ar", { title: ACC.ar.loginMeta, path: "/login" }), robots: { index: false } };
export default function Page() { return <Login lang="ar" mail={mailConfigured()} />; }
