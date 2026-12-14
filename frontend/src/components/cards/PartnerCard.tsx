import { Card } from "react-bootstrap";
import { Link } from "react-router";
import type { SociaDTO } from "../../data/socias";
import { truncateText } from "../../utils";

type PartnerCardProps = {
  partner: SociaDTO;
  index?: number;
};


export function PartnerCard({ partner, index }: PartnerCardProps) {
  return (
    <Card className={`partner-card card shadow-sm h-100 border-none ${index === 0 ? 'featured' : ''}`}>
        <figure className="card-img-figure">
          <Card.Img src={partner.imageUrl} alt={`Retrato de ${partner.nombre}`}></Card.Img>
        </figure>
        <Card.Body>
            <Card.Title className="fw-bold" >{partner.nombre}</Card.Title>
            <Card.Subtitle className="mb-5">{partner.especialidad}</Card.Subtitle>
            <Card.Text>{truncateText(partner.bio)}</Card.Text>
        </Card.Body>
        <Link className="overlay overlay-tip" to={`/socias/${partner.id}`} aria-label={`Ver perfil de ${partner.nombre}`}></Link>
    </Card>
  );
}
