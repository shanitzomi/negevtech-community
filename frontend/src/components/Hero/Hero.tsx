type Props = { title: string; subtitle: string; buttonLabel: string; buttonLink: string }

export default function Hero({ title, subtitle, buttonLabel, buttonLink }: Props) {
  return (
    <div className="hero">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <a className="primary" href={buttonLink}>{buttonLabel}</a>
    </div>
  )
}
