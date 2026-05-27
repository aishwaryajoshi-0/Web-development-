import { labs } from "../../../data/labs";

export default async function PracticalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

  const lab = labs.find(
    (item) => item.id === Number(id)
  );

  if (!lab) {
    return (
      <div className="p-10 text-3xl">
        Practical not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pink-50 p-10">

      <h1 className="text-5xl font-bold text-slate-800">
        {lab.title}
      </h1>

      <p className="mt-6 text-xl text-slate-600">
        {lab.description}
      </p>

      {/* Technology */}
      <div className="mt-10 bg-white p-8 rounded-3xl shadow-lg">

        <h2 className="text-3xl font-bold text-pink-600">
          Technology Used
        </h2>

        <p className="mt-4 text-lg text-slate-700">
          {lab.tech}
        </p>

      </div>

      {/* Code Section */}
      <div className="mt-10 bg-slate-900 text-pink-200 p-8 rounded-3xl shadow-lg overflow-x-auto">

        <h2 className="text-3xl font-bold mb-6">
          Source Code
        </h2>

        <pre className="whitespace-pre-wrap">
          <code>
            {lab.code}
          </code>
        </pre>

      </div>

      {/* Explanation */}
      <div className="mt-10 bg-white p-8 rounded-3xl shadow-lg">

        <h2 className="text-3xl font-bold text-pink-600">
          Explanation
        </h2>

        <p className="mt-4 text-lg text-slate-700 leading-relaxed">
          {lab.explanation}
        </p>

      </div>

      {/* Live Output */}
<div className="mt-10 bg-white p-8 rounded-3xl shadow-lg">

  <h2 className="text-3xl font-bold text-pink-600 mb-6">
    Live Output
  </h2>

  <div
    className="border-2 border-pink-200 rounded-2xl p-6"
    dangerouslySetInnerHTML={{
      __html: lab.output || "",
    }}
  />

</div>

    </div>
  );
}