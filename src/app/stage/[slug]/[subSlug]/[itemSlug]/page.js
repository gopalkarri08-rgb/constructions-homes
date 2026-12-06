import { redirect } from "next/navigation";

/** Items now expand inline on the stage page. Old links jump to the item. */
export default async function ItemRedirect({ params }) {
  const { slug, itemSlug } = await params;
  redirect(`/stage/${slug}#item-${itemSlug}`);
}
