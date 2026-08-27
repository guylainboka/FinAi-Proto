import Image from 'next/image'
import Link from 'next/link'

export default function PreviewPage() {
  return (
    <main style={{fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial", padding: 24}}>
      <header style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <Image src="/icon-light-32x32.png" alt="FinAi" width={64} height={64} />
        <div>
          <h1 style={{margin: 0}}>FinAi — Aperçu du projet</h1>
          <p style={{margin: '4px 0 0', color: '#666'}}>Prototype d'interface pour un agent financier — SPA mobile-style (Next.js)</p>
        </div>
      </header>

      <section style={{marginTop: 32, display: 'grid', gap: 12, maxWidth: 900}}>
        <p>
          Cette page est une preview statique du projet FinAi. Elle présente rapidement
          le concept, les principales fonctionnalités et permet d'accéder à l'application
          prototype depuis la racine.
        </p>

        <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
          <div style={{flex: '1 1 240px', padding: 16, border: '1px solid #e6e6e6', borderRadius: 8}}>
            <h3 style={{marginTop: 0}}>Prototype mobile</h3>
            <p style={{margin: 0}}>Écrans d'onboarding, historique, notifications et gestion des paiements.</p>
          </div>

          <div style={{flex: '1 1 240px', padding: 16, border: '1px solid #e6e6e6', borderRadius: 8}}>
            <h3 style={{marginTop: 0}}>Composants réutilisables</h3>
            <p style={{margin: 0}}>UI atoms et shells sous components/ui et components/finai.</p>
          </div>

          <div style={{flex: '1 1 240px', padding: 16, border: '1px solid #e6e6e6', borderRadius: 8}}>
            <h3 style={{marginTop: 0}}>Basé sur Next.js</h3>
            <p style={{margin: 0}}>App Router (dossier app/), TypeScript et pnpm.</p>
          </div>
        </div>

        <div style={{marginTop: 16}}>
          <Link href="/">
            <button style={{background: '#2f5ce0', color: 'white', padding: '10px 16px', borderRadius: 8, border: 'none', cursor: 'pointer'}}>
              Ouvrir l'application
            </button>
          </Link>
          <Link href="https://github.com/guylainboka/FinAi-Proto" style={{marginLeft: 12}}>
            <a target="_blank" rel="noreferrer" style={{marginLeft: 12}}>Voir le repo</a>
          </Link>
        </div>

        <footer style={{marginTop: 40, color: '#888'}}>
          <small>Pour personnaliser cette page : ajouter des images dans /public, ou demander une preview interactive qui embarque <code>components/finai/app-shell.tsx</code>.</small>
        </footer>
      </section>
    </main>
  )
}
