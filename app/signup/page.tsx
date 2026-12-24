
import { signUp } from "../../actions";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto max-w-lg p-6">
      <h1 className="text-2xl font-bold text-green-800">
        Kirkiri Asusu
      </h1>

      <p className="my-3">
        Rajista ga manya masu shekaru 18 zuwa sama kawai.
      </p>

      {params.error && (
        <p className="my-3 text-red-600">
          An samu matsala. Ka duba bayanan da ka shigar.
        </p>
      )}

      {params.success === "check-email" && (
        <p className="my-3 text-green-700">
          An karɓi rajistarka. Ka duba imel domin tabbatarwa.
        </p>
      )}

      <form action={signUp} className="space-y-4">
        <label className="block">
          Imel
          <input
            type="email"
            name="email"
            required
            className="mt-1 w-full rounded border p-3"
          />
        </label>

        <label className="block">
          Kalmar sirri (aƙalla haruffa 12)
          <input
            type="password"
            name="password"
            minLength={12}
            required
            className="mt-1 w-full rounded border p-3"
          />
        </label>

        <label className="block">
          Ranar haihuwa
          <input
            type="date"
            name="date_of_birth"
            required
            className="mt-1 w-full rounded border p-3"
          />
        </label>

        <label className="flex items-start gap-2">
          <input
            type="checkbox"
            name="adult_confirmation"
            required
            className="mt-1"
          />
          Na tabbatar cewa na kai shekaru 18 ko sama da haka.
        </label>

        <button
          type="submit"
          className="w-full rounded bg-green-800 p-3 font-bold text-white"
        >
          Yi Rajista
        </button>
      </form>
    </main>
  );
}
