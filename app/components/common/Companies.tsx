import { companiesLogo, type CompanyLogo } from '../../data/companiesLogo';

// Duplicamos para que el marquee sea continuo sin salto visible
const logos = [...companiesLogo, ...companiesLogo];

export function Companies() {
  return (
    <div id="trusterWrapper">
      <p id="trusterTitle">Con la confianza de</p>
      <div id="truster-marquee">
        <div id="truster-track">
          {logos.map(({ name, logo }: CompanyLogo, i) => (
            <img
              key={`${name}-${i}`}
              id="truster-logo"
              src={logo}
              alt={name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Companies;

