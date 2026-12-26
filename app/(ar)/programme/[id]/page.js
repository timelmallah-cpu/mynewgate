import Programme, { staticParams, programmeMeta } from "@/components/Programme";

export const generateStaticParams = staticParams;
// Rebuilt daily so the "all published dates have passed" note appears without a new deploy.
export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { id } = await params;
  return programmeMeta(id, "ar");
}

export default async function Page({ params }) {
  const { id } = await params;
  return <Programme id={id} lang="ar" />;
}
