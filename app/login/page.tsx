
import { signIn } from "../../actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
  
}) {
  const params = await searchParams;

  return (    <main>
      <h1 className="text-2xl font-bold text-green-800">
        Shiga Asusu
      </h1>
    {params.error === "invalid" && (
  <p className="text-red-600">
    Imel ko kalmar sirri ba daidai ba ne.
  </p>
)}

      <p>
        Shiga asusunka ta hanyar imel da kalmar sirri.
      </p>

      <form action={signIn}>
        <label>
          Imel
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
          />
        </label>

        <label>
          Kalmar sirri
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
          />
        </label>

        <button type="submit">
          Shiga
        </button>
      </form>
      
<p className="mt-4 text-center">
  Ba ka da asusu?{" "}
  <a
    href="/signup"
    className="font-bold text-green-800 underline"
  >
    Kirkiri Asusu
  </a>
</p>
      
    </main>
  );
}
