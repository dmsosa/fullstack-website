import { Card } from "react-bootstrap";
import { Link } from "react-router";
import type { SociaDTO } from "../../data/socias";
import { truncateText } from "../../utils";

export type PublicSocia = {
  id: string;
  name: string;
  imageUrl: string;
  specialty: string;
  bio: string;
  portfolio: string[];
};
type PartnerCardProps = {
  partner: SociaDTO;
  index?: number;
};


export function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <Card className="partner-card card shadow-sm hoverable">
        <Card.Img className="card-img" src={partner.imageUrl}></Card.Img>
        <Card.Body>
            <Card.Title className="h3 fw-bold">{partner.nombre}</Card.Title>
            <Card.Subtitle className="mb-5">{partner.especialidad}</Card.Subtitle>
            <Card.Text>{truncateText(partner.bio)}</Card.Text>
        </Card.Body>
        <Link className="overlay" to={`/socias/${partner.nombre}`}></Link>
    </Card>
  );
}