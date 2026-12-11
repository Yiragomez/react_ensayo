import type { ReactNode } from "react";
import Logo from "./Logo";

type Props = { children: ReactNode };

export default function AuthLayout({ children }: Props) {
  return (
    <div className="tumed-auth">
      <div className="auth">
        <header className="auth-top">
          <Logo />
          <h1 className="slogan">
            Cuida tu salud,
            <br />
            <span>vive mejor</span>
          </h1>
        </header>

        <div className="auth-bg-cross" aria-hidden="true" />

        <main className="auth-main">
          <div className="auth-hero">
            <img
              src="/tumed/pareja.jpg"
              alt="Pareja de adultos mayores sonriendo"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
          <section className="auth-card">{children}</section>
        </main>

        <div className="auth-wave" aria-hidden="true" />
      </div>
    </div>
  );
}
