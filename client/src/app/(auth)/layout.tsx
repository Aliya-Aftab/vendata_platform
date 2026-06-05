export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh">
      <div className="flex-1 bg-white">
        <div className="mx-auto flex h-full max-w-2xl flex-col justify-center">
          {children}
        </div>
      </div>
      <div className="relative hidden w-[40vw] border-l border-slate-200 lg:flex flex-col items-center justify-center bg-slate-950">
        <div className="text-center px-12 max-w-lg">
          <h2 className="text-4xl font-bold tracking-tight text-white mb-4">
            Vendata
          </h2>
          <p className="text-lg text-slate-400">
            The intelligent infrastructure for distributing digital assets and software securely.
          </p>
        </div>
      </div>
    </div>
  );
}