import Link from "next/link";
import { halls } from "../halls";

export default function Halls() {
  return (
    <ul>
      {halls.map((h) => (
        <li key={h.id}>
          <Link href={`/halls/${h.id}`}>{h.name}</Link>
        </li>
      ))}
    </ul>
  );
}