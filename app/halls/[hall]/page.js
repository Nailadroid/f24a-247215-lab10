import Link from "next/link";
import { halls } from "../../halls";

export default async function Hall({ params }) {
  const { hall } = await params;
  const item = halls.find((h) => h.id === hall);
  const freeCount = item.seats.filter((s) => !item.given.includes(s)).length;

  return (
    <>
      <h2>{item.name}</h2>
      <ul>
        {item.seats.map((s) => (
          <li key={s} className={item.given.includes(s) ? "given" : ""}>
            {s}
          </li>
        ))}
      </ul>
      <p>Free: {freeCount}</p>
      <Link href="/halls">Back to the halls</Link>
    </>
  );
}