import { halls } from "../../../halls";

export async function GET(request, { params }) {
  const { hall } = await params;
  const item = halls.find((h) => h.id === hall);
  if (!item) {
    return Response.json({ error: "No hall with that name" }, { status: 404 });
  }
  const freeSeats = item.seats.filter((s) => !item.given.includes(s));
  return Response.json(freeSeats);
}