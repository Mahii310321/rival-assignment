const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export default function HomePage() {
  return (
    <section className="flex min-h-screen items-center bg-background px-6 py-12">
      <div className="mx-auto w-full max-w-5xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Task Management App
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            Organize work with one frontend and interchangeable backends.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            This milestone sets up the Next.js frontend foundation with
            TypeScript, Tailwind CSS, and environment-based API configuration.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-foreground">
              Frontend
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Next.js app router with TypeScript and Tailwind CSS.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-foreground">
              API Target
            </h2>
            <p className="mt-2 break-all text-sm leading-6 text-slate-600">
              {apiUrl}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-foreground">
              Next Step
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Add the Node.js Express API foundation in Milestone 3.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

