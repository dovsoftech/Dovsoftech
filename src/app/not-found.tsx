import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60svh] flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="font-heading text-6xl font-bold text-primary">404</p>
      <h1 className="font-heading text-2xl font-bold text-night dark:text-white">
        Page introuvable
      </h1>
      <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
        La page que vous cherchez n'existe pas ou a été déplacée.
      </p>
      <Link href="/" className="btn-primary">
        Retour à l'accueil
      </Link>
    </div>
  );
}
