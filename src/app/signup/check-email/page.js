import { redirect } from "next/navigation";
import Container from "@/components/Container";
import CheckEmail from "@/components/CheckEmail";
import { safeNext } from "@/lib/safe-next";
import { getViewer } from "@/lib/session";

export const metadata = { title: "Confirm your email", robots: { index: false, follow: false } };

export default async function CheckEmailPage({ searchParams }) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const email = String(params.email || "").slice(0, 200);
  const viewer = await getViewer();
  if (viewer.user) redirect(next);

  return (
    <Container className="py-14 sm:py-20">
      <div className="mx-auto max-w-md rounded-2xl border border-line bg-ink-soft px-5 py-8 text-center shadow-sm sm:px-7">
        <CheckEmail email={email} next={next} />
      </div>
    </Container>
  );
}
