import { labs } from "../data/labs";

export default function Labs() {
  return (
    <section className="py-24 px-8 bg-pink-100 min-h-screen">

      <h2 className="text-5xl font-bold text-center text-slate-800">
        Digital Lab Manual
      </h2>

      <p className="text-center text-slate-600 mt-4 text-lg">
        Interactive and runnable practical assignments
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

        {labs.map((lab) => (

          <div
            key={lab.id}
            className="bg-white rounded-3xl p-8 shadow-xl border border-pink-100 hover:scale-105 transition duration-300"
          >

            <span className="inline-block px-4 py-2 bg-pink-200 text-pink-700 rounded-full text-sm font-medium">

              {lab.tech}

            </span>

            <h3 className="text-2xl font-bold text-slate-800 mt-6 leading-snug">

              {lab.title}

            </h3>

            <p className="text-slate-600 mt-4 leading-relaxed">

              {lab.description}

            </p>

            <a
              href={`/labs/${lab.id}`}
              className="inline-block mt-8 px-6 py-3 bg-pink-500 text-white rounded-xl hover:bg-pink-600 hover:scale-105 transition duration-300 cursor-pointer"
            >
              View Practical
            </a>

          </div>

        ))}

      </div>

    </section>
  );
}