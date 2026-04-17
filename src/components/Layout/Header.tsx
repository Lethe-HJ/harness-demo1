export function Header() {
  return (
    <header
      role="banner"
      style={{
        height: '56px',
        backgroundColor: 'white',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'center',
        padding: '0 1.5rem',
      }}
    >
      <h1 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1f2937' }}>
        react入门
      </h1>
    </header>
  )
}