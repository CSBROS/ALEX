export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="text-white text-2xl">
      Artwork: {slug}
    </div>
  );
}

