import { T, Branch } from "gt-next";

export default function ContentRatingBadge({
  rating,
}: {
  rating: "G" | "PG" | "PG-13" | "R";
}) {
  const colorMap = {
    G: "bg-green-700",
    PG: "bg-yellow-700",
    "PG-13": "bg-orange-700",
    R: "bg-red-700",
  };

  return (
    <T>
      <span
        className={`inline-block px-2 py-0.5 text-xs font-semibold rounded ${colorMap[rating]} text-white`}
      >
        <Branch
          branch={rating}
          G={<>Rated G</>}
          PG={<>Rated PG</>}
          PG-13={<>Rated PG-13</>}
          R={<>Rated R</>}
        />
      </span>
    </T>
  );
}
