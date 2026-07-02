export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
    
  let languages=["python","javascript","java","c++","c#","php","ruby","go","typescript"]
  if (languages.includes(slug)) {
    return <h1>Post: {slug}</h1>;
  }
  else{
    return <h1>Post not found</h1>;
  }

  return <h1>Post: {slug}</h1>;
}