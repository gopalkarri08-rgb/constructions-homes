import { redirect } from "next/navigation";

/** Steps now live on the stage page. Old links jump to the step section. */
export default async function SubStageRedirect({ params }) {
  const { slug, subSlug } = await params;
  redirect(`/stage/${slug}#${subSlug}`);
}
