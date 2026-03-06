import { socialMediaLinks, type SocialMediaLink } from '../../data/SocialMedia';

// Duplicamos para que el marquee sea continuo sin salto visible
const links = [...socialMediaLinks, ...socialMediaLinks];

export function SocialMediaLinks() {
  return (
    <div id="socialWrapper">
      <p id="socialTitle">Síguenos en redes sociales</p>
      <div id="social-marquee">
        <div id="social-track">
          {links.map(({ name, url, icon }: SocialMediaLink, i) => (
            <a
              key={`${name}-${i}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              id="social-logo"
            >
              <img src={icon} alt={name} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SocialMediaLinks;

