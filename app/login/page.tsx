
import { signIn } from "../../actions";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main>
      <h1 className="text-2xl font-bold text-green-800">
        Shiga Asusu
      </h1>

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
    </main>
  );
}
