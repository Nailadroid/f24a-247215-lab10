import Link from "next/link";

export default function Home() {
  return (
    <>
      <h2>Welcome to the exam office</h2>
      <Link href="/halls">See the halls</Link>
    </>
  );
}