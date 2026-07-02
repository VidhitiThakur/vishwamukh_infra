import Image from "next/image";

interface Props {
  image: string;
  title: string;
  description: string;
}

export default function ProjectCard({
  image,
  title,
  description,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-2xl shadow-lg bg-white transition duration-500 hover:-translate-y-2 hover:shadow-2xl">

      <div className="overflow-hidden">

        <Image
          src={image}
          alt={title}
          width={600}
          height={400}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
        />

      </div>

      <div className="p-6">

        <h2 className="text-2xl font-bold text-blue-900">
          {title}
        </h2>

        <p className="mt-4 text-gray-600">
          {description}
        </p>

        <button className="mt-6 bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg text-white">
          View Project
        </button>

      </div>

    </div>
  );
}