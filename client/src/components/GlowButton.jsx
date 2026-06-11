function GlowButton({ label, variant = 'primary' }) {
  const base = 'rounded-3xl px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5';
  const styles = {
    primary: 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-[0_0_35px_rgba(34,211,238,0.28)]',
    secondary: 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-[0_0_35px_rgba(168,85,247,0.28)]'
  };

  return <button type="button" className={`${base} ${styles[variant]}`}>{label}</button>;
}

export default GlowButton;
