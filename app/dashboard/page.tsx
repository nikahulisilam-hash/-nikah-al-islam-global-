import { redirect } from "next/navigation";
import { createClient } from "../../server";
import { signOut } from "../../actions";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main>
      <h1>NIKAH AL-ISLAM GLOBAL</h1>

      <h2>Allon Mai Amfani</h2>

      <p>Barka da zuwa shafinka.</p>

      <p>An tabbatar da shiga asusunka.</p>

      <form action={signOut}>
        <button type="submit">Fita daga Asusu</button>
      </form>
    </main>
  );
}
